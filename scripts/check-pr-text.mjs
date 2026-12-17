import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CATEGORY_LABELS = {
  profanity: 'Profanity or insults',
  hate: 'Hate speech or slurs',
  sexual: 'Sexual content',
  threat: 'Threats or encouragement of harm',
  spam: 'Doxxing, spam, or scam text',
};

const LIST_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'moderation-list.txt');
const REPORT_PATH = 'moderation-report.md';
const TEXT_FILE = /\.(md|mdx|txt)$/i;
const SKIP_FILES = new Set(['scripts/moderation-list.txt']);

// Narrow phrase exceptions for terms that can appear in normal writing.
// The slurs "chink" and "chinks" are still blocked everywhere else.
const ALLOWED_PHRASES = [
  /\bchinks?\s+in\s+(?:(?:the|his|her|its|their|your|my|our)\s+)?(?:own\s+)?armou?r\b/g,
];

function stripAllowedPhrases(value) {
  return ALLOWED_PHRASES.reduce(
    (text, pattern) => text.replace(pattern, ' '),
    value,
  );
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/@/g, 'a')
    .replace(/\$/g, 's');
}

function buildPattern(term) {
  return normalize(term)
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      [...word]
        .map((char) => (/[a-z]/.test(char) ? `${char}+` : escapeRegExp(char)))
        .join(''),
    )
    .join('\\s+');
}

function loadRules() {
  return readFileSync(LIST_PATH, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const separator = line.indexOf('|');
      if (separator === -1) return null;

      const category = line.slice(0, separator).trim();
      const term = line.slice(separator + 1).trim();
      if (!category || !term) return null;

      return {
        category,
        term,
        regex: new RegExp(`(?<![a-z])${buildPattern(term)}(?![a-z])`, 'g'),
      };
    })
    .filter(Boolean);
}

function mask(value) {
  return value
    .split(/\s+/)
    .map((word) => (word.length <= 1 ? '*' : `${word[0]}${'*'.repeat(word.length - 1)}`))
    .join(' ');
}

function git(args) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  });
}

function scanLines(lines, locationLabel, rules, violations, includeLineNumber = false) {
  for (let index = 0; index < lines.length; index += 1) {
    const normalized = stripAllowedPhrases(normalize(lines[index] ?? ''));
    if (!normalized.trim()) continue;

    for (const rule of rules) {
      rule.regex.lastIndex = 0;
      for (const match of normalized.matchAll(rule.regex)) {
        violations.push({
          location:
            includeLineNumber || lines.length > 1
              ? `${locationLabel} line ${index + 1}`
              : locationLabel,
          category: rule.category,
          masked: mask(match[0]),
        });
      }
    }
  }
}

function readEvent() {
  if (!process.env.GITHUB_EVENT_PATH || !existsSync(process.env.GITHUB_EVENT_PATH)) {
    return {};
  }

  try {
    return JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  } catch {
    return {};
  }
}

function main() {
  const rules = loadRules();
  const event = readEvent();
  const baseSha =
    process.env.BASE_SHA || event.pull_request?.base?.sha || 'HEAD^';
  const headRef = process.env.HEAD_REF || 'refs/remotes/origin/pr-head';
  const title = process.env.PR_TITLE ?? event.pull_request?.title ?? '';
  const body = process.env.PR_BODY ?? event.pull_request?.body ?? '';

  const violations = [];

  if (title.trim()) {
    scanLines([title], 'Pull request title', rules, violations);
  }

  if (body.trim()) {
    scanLines(
      body.split(/\r?\n/),
      'Pull request description',
      rules,
      violations,
      true,
    );
  }

  let changedFiles = [];
  try {
    changedFiles = git([
      'diff',
      '--name-only',
      '--diff-filter=ACMR',
      `${baseSha}...${headRef}`,
    ])
      .split(/\r?\n/)
      .map((file) => file.trim())
      .filter(Boolean);
  } catch (error) {
    console.error('Could not read the pull request diff.');
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 2;
    return;
  }

  for (const file of changedFiles) {
    if (!TEXT_FILE.test(file) || SKIP_FILES.has(file)) continue;

    let content = '';
    try {
      content = git(['show', `${headRef}:${file}`]);
    } catch {
      continue;
    }

    scanLines(content.split(/\r?\n/), file, rules, violations, true);
  }

  const seen = new Set();
  const unique = violations.filter((violation) => {
    const key = `${violation.location}|${violation.category}|${violation.masked}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const blocked = unique.length > 0;
  let report = 'No inappropriate text was found in this pull request.\n';

  if (blocked) {
    const shown = unique.slice(0, 25);
    const extra = unique.length - shown.length;

    report = [
      '## Pull request closed by the content check',
      '',
      'Thank you for your submission. This pull request was closed automatically because it contains text that breaks the content rules.',
      '',
      '**What the check found:**',
      '',
      ...shown.map(
        (violation) =>
          `- \`${violation.location.replace(/`/g, "'")}\`: **${
            CATEGORY_LABELS[violation.category] ?? violation.category
          }** - matched "${violation.masked}"`,
      ),
      ...(extra > 0 ? ['', `Plus ${extra} more issue${extra === 1 ? '' : 's'}.`] : []),
      '',
      '**What to do next:**',
      '',
      '- Remove or rewrite the listed text.',
      '- Read the full rules on the Contribute page or in `CONTRIBUTING.md`.',
      '- Open a new pull request or reopen this one after you fix the text. The check will run again.',
      '',
      'If you think this closure is a mistake, open an issue in this repository or ask on Discord: https://discord.gg/PGUX2pBnjx',
      '',
    ].join('\n');
  }

  writeFileSync(REPORT_PATH, report);

  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `blocked=${blocked}\n`);
  }

  console.log(
    blocked
      ? `Blocked: found ${unique.length} inappropriate text match${unique.length === 1 ? '' : 'es'}.`
      : 'Clean: no inappropriate text found.',
  );

  for (const violation of unique.slice(0, 25)) {
    console.log(
      `- ${violation.location}: ${CATEGORY_LABELS[violation.category] ?? violation.category} ("${violation.masked}")`,
    );
  }
}

main();
