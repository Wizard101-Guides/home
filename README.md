# Wizard101 Guides

An unofficial, fan-made guide library for Wizard101. Every guide is a Markdown file in this repository, so players can share guides through pull requests.

The site is built with [Astro](https://astro.build/) and published as a static site on GitHub Pages. There is no backend, database, or sign-in.

> Wizard101 Guides is an unofficial fan-made website. It is not affiliated with, endorsed by, or sponsored by KingsIsle Entertainment or Wizard101. Wizard101 and all related names, logos, artwork, characters, and other assets belong to KingsIsle Entertainment and their respective rights owners. All rights reserved.

## Local development

You need Node.js 22.23.4 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:4321/home/` in your browser. The site uses `/home` as its base path to match the GitHub Pages address.

Other commands:

```bash
npm run build    # Build the production site into dist/
npm run preview  # Preview the production build
npm run check    # Run Astro's type and content checks
```

## Add a guide

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for the full rules.

1. Copy [`docs/guide-template.md`](docs/guide-template.md) to `src/content/guides/<your-guide-name>.md`.
2. Fill in the required fields: `title`, `summary`, `author`, `category`, and `publishedAt`. Optional fields are `updatedAt` and `tags`.
3. Write the guide body. Do not add a `#` title at the top; the site shows the title from `title`.
4. Run `npm run build` to check the guide fields and page.
5. Commit the file to a branch and open a pull request.

A GitHub Actions check builds the site on every pull request. When a guide is merged into `main`, the deploy workflow publishes the new version.

## Community

Join the community on Discord: **https://discord.gg/PGUX2pBnjx**

Guides are written by community members and may not be accurate or up to date. This warning appears on every page.

## Hosting on GitHub Pages

The repository is set up for the project site at:

**https://wizard101-guides.github.io/home/**

The address matches the remote `Wizard101-Guides/home` and the `site` and `base` values in `astro.config.mjs`. If the repository moves or gets a custom domain, update those two values in `astro.config.mjs`.

The **Set up GitHub Pages** workflow (`.github/workflows/setup-pages.yml`) turns on GitHub Pages with GitHub Actions as the source and then starts the deploy workflow. Run it once from **Actions → Set up GitHub Pages → Run workflow**. The deploy workflow also tries to turn on Pages when it runs.

GitHub usually blocks the default `GITHUB_TOKEN` from creating a Pages site. If the setup workflow reports that it cannot enable Pages, choose one of these options:

1. Add a repository secret named `PAGES_TOKEN` with a personal access token that has the `repo` scope (or Pages write access), then run **Set up GitHub Pages** again.
2. Or open **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**, then run the **Deploy to GitHub Pages** workflow.

The deploy workflow in `.github/workflows/deploy.yml` publishes the site. The pull request check is in `.github/workflows/ci.yml`.

## Project layout

```text
.github/
  PULL_REQUEST_TEMPLATE.md   Checklist for guide pull requests
  workflows/ci.yml           Build check for pull requests
  workflows/deploy.yml       GitHub Pages deploy from main
  workflows/setup-pages.yml  Enable GitHub Pages and start the deploy
  workflows/moderate-pr.yml  Close pull requests with inappropriate text
docs/guide-template.md       Copyable guide template
scripts/
  check-pr-text.mjs          Pull request text checker
  moderation-list.txt        Blocked words and phrases for the checker
public/favicon.svg           Original site icon
src/
  components/                Header, footer, guide card, disclaimer callout
  content.config.ts          Guide fields and validation
  content/guides/            All guides, one Markdown file each
  layouts/BaseLayout.astro   Shared page layout and metadata
  lib/                       Site links, disclaimer text, guide helpers
  pages/                     Home, guides, contribute, and disclaimer pages
  styles/global.css          Site styles
astro.config.mjs             Site URL and base path
```

## Content rules and accuracy

The Contribute page and [`CONTRIBUTING.md`](CONTRIBUTING.md) list what contributors cannot post. Every page also shows the full disclaimer and a warning that user-submitted guides may not be accurate or up to date.

## Rights and disclaimer

This project is not affiliated with KingsIsle Entertainment or Wizard101. Do not add official logos, screenshots, artwork, or other game assets that you do not own or have permission to share. The full statement appears on every page and on the `/disclaimer/` page. To raise a rights concern, open an issue in the repository.
