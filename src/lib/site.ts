export const SITE = {
  name: 'Wizard101 Guides',
  description: 'A fan-made library of community-written guides for Wizard101.',
  repo: 'https://github.com/Wizard101-Guides/home',
  newGuideUrl:
    'https://github.com/Wizard101-Guides/home/new/main/src/content/guides?filename=my-guide.md',
  issuesUrl: 'https://github.com/Wizard101-Guides/home/issues',
  discordUrl: 'https://discord.gg/PGUX2pBnjx',
};

export const DISCLAIMER =
  'Wizard101 Guides is an unofficial fan-made website. It is not affiliated with, endorsed by, or sponsored by KingsIsle Entertainment or Wizard101. Wizard101 and all related names, logos, artwork, characters, and other assets belong to KingsIsle Entertainment and their respective rights owners. All rights reserved.';

export const ACCURACY_WARNING =
  'Guides are written by community members and may not be accurate or up to date. Game updates can change details at any time. Check important facts in the game before you rely on them.';

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Build an internal link that respects the configured Astro base path. */
export function href(path = '/'): string {
  if (!path || path === '/') {
    return `${basePath}/`;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
