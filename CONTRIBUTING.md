# Contributing to Wizard101 Guides

Thank you for sharing a guide. Every guide is a Markdown file added through a pull request. You do not need to edit the site code to add one.

Wizard101 Guides is an unofficial fan site. By contributing, you agree that your guide will not present this site as official or affiliated with KingsIsle Entertainment or Wizard101.

## Rules: what you cannot post

A pull request that breaks a rule will be closed. A published guide that breaks a rule may be edited or removed.

A GitHub Actions check runs on every pull request. It scans the pull request title, description, and changed Markdown files for inappropriate text such as profanity, hate speech, sexual content, threats, doxxing, and scam spam. If it finds a problem, it comments on the pull request with the reason and closes the pull request. Fix the text, then open a new pull request or reopen the old one.

- Do not post text, guides, or images copied from another website, book, or creator without credit and permission. Write the guide in your own words.
- Do not post game logos, screenshots, artwork, music, videos, or other assets you do not own or have permission to share.
- Do not post cheats, hacks, exploits, scams, phishing links, malware, or links to them.
- Do not post private information about yourself or anyone else, such as real names, addresses, emails, phone numbers, or account details.
- Do not post hate speech, harassment, threats, bullying, sexual content, or anything that targets or harms other players.
- Do not post ads, referral links, paid services, account sales or trades, or spam.
- Do not post scripts, embedded HTML, tracking links, or anything that asks readers for a password or payment.
- Do not claim that this site or a guide is official, approved, or endorsed by KingsIsle Entertainment or Wizard101.
- Do not post advice that encourages breaking the game rules or the law.
- Do not post deliberately misleading content, guesses presented as facts, or content that is unrelated to Wizard101.

## Before you write

- Write the guide in your own words. Do not copy another guide or website.
- Keep game facts accurate for the current game. Test your advice when you can. Guides may become out of date after a game update.
- Do not upload game logos, screenshots, artwork, music, or other assets that you do not own or have permission to share.
- Use plain Markdown. Do not add scripts, embedded HTML, or tracking links.
- Explain the steps so a new player can follow them.
- Send one guide per pull request when you can.

## Add a guide with a pull request

1. Copy [`docs/guide-template.md`](docs/guide-template.md).
2. Save it as one file in `src/content/guides/`. Use a lowercase name with hyphens, such as `my-first-guide.md`. The file name becomes the guide address.
3. Fill in the front matter fields and replace the example sections. Do not add a `#` title at the top of the guide body. The site shows the title from the `title` field.
4. Run `npm install` and `npm run build` if you work locally. Fix any errors shown by the build.
5. Commit the file to a new branch, push the branch to your fork, and open a pull request against `main`.
6. The pull request check builds the site. A maintainer reviews the guide and merges it when it is ready.

You can also open a new file directly on GitHub from the **Contribute** page on the site.

## Required fields

Each guide starts with front matter between two lines of three hyphens:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | 3 to 100 characters. Shown as the page title. |
| `summary` | Yes | 20 to 240 characters. One or two sentences about what the guide helps with. |
| `author` | Yes | Your name or GitHub username. |
| `category` | Yes | 2 to 40 characters. Use an existing topic when you can, such as Getting Started, Deck Building, or Group Play. |
| `publishedAt` | Yes | Date in `YYYY-MM-DD` format. |
| `updatedAt` | No | Date of a large revision, in `YYYY-MM-DD` format. |
| `tags` | No | Up to 8 short labels. |

The content schema in `src/content.config.ts` checks these fields when the site builds. A missing or invalid field stops the build with an error that names the guide file.

## Writing style

- Start the guide body with a short paragraph that says what the guide covers and who it is for.
- Use `##` for main sections and `###` for sub-sections.
- Use short paragraphs, lists, and tables so the guide is easy to scan.
- Use blockquotes for a tip or warning. For example:

  ```markdown
  > **Tip:** Write down the deck you used for a hard fight.
  ```

- Keep the title short and clear. Avoid clickbait.

## Local checks

```bash
npm install
npm run build
npm run check
```

`npm run build` also checks the guide fields. Run it before you open the pull request.

## Site changes

If you change site files, keep the design original. Do not add official Wizard101 logos, artwork, fonts, or screenshots. Keep the full disclaimer in the footer on every page and in the callouts on the home page, guide pages, and disclaimer page.

## Questions

Open an issue in the repository or join the [Discord community](https://discord.gg/PGUX2pBnjx) if you are unsure about a topic, a category, or a rule. A maintainer will help you before you spend time on the guide.
