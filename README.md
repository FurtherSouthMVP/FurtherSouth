# Further South

The Further South convention site is built with Astro 7 and Tailwind CSS 4. Cloudflare Pages builds and deploys the static site.

## Getting started

Use Node.js 22.23.4 or newer. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/) to see your changes.

If the dev server feels slow when switching between pages, try previewing a production build. This works best when reviewing the site, as you'll need to rebuild after making changes.

```sh
npm ci
npm run build
npm run preview
```

## Project structure

```text
├── .githooks/pre-push          Local formatting and Astro checks
├── .github/
│   ├── dependabot.yml          Monthly dependency updates
│   └── workflows/checks.yml    Prettier and Astro checks
├── .scripts/setup-hooks.mjs    Configure Git hooks after installing dependencies
├── .vscode/                    Recommended extensions and dev server launcher
├── public/                     Files served as-is, including the favicon
├── src/
│   ├── archive/                Old content outside the pages collection
│   ├── assets/                 Images imported by pages and components
│   ├── components/             Reusable Astro components, including navigation
│   ├── content/                Markdown and MDX pages grouped by section
│   ├── content.config.ts       Pages collection and frontmatter schema
│   ├── data/site.ts            Shared event details, hotel links and menu sections
│   ├── layouts/
│   │   ├── Layout.astro        Site header, footer and global styles
│   │   └── Content.astro       Article layout and typography
│   ├── pages/
│   │   ├── index.astro         Homepage
│   │   └── [...slug].astro     Routes for the pages collection
│   └── styles/global.css       Tailwind theme and site-wide CSS
└── astro.config.mjs            MDX and Tailwind integration
```

### Where changes belong

- Write editorial content in Markdown or MDX. Use Markdown syntax for headings, lists and emphasis, even inside MDX files.
- Build reusable UI and interactive elements as Astro components. For example, `ImageParagraph` positions the image while the MDX supplies the text.
- Keep shared event details and other repeated facts in `src/data/` so they can be updated and managed in one place.
- Use Tailwind utilities or a scoped `<style>` block for styles specific to one component.

### Editing a page

Edit the homepage in `src/pages/index.astro`. For other pages, find the matching file under `src/content/`. Choose MDX when you need to embed a component.

For example, `src/content/activities/charity.mdx` becomes `/activities/charity/`. Its frontmatter supplies the page title and menu order.

```yaml
---
title: "Charity"
sortIndex: 4
---
```

Lower numbers appear first. To add a top-level section, add its folder to `site.nav` in `src/data/site.ts`. An `index.md` or `index.mdx` inside that folder provides the section's landing page.

## Commands

| Command                   | Action                                       |
| ------------------------- | -------------------------------------------- |
| `npm run dev`             | Start the development server                 |
| `npm run format`          | Check formatting without changing files      |
| `npm run format:write`    | Apply Prettier formatting                    |
| `npm run check`           | Run Astro diagnostics                        |
| `npm run verify`          | Check formatting, then run Astro diagnostics |
| `npm run build`           | Build the static site in `dist/`             |
| `npm run preview`         | Preview the local build                      |
| `npm run astro -- --help` | Show Astro CLI commands                      |

### Before pushing

`npm ci` and `npm install` set this clone's `core.hooksPath` to `.githooks`. Before a push, Git runs `npm run verify` on your working tree, including uncommitted changes. If formatting fails, run `npm run format:write`, review the diff and commit the fixes before pushing again.

If you already have Git hooks or setup fails, run `npm run verify` manually before pushing. It runs both `npm run format` and `npm run check`.

## VS Code

Open the repository root and install the workspace recommendations from the Extensions view. For IntelliSense features like **Go to Definition** and **Find All References** across MDX and Astro files, enable the optional TypeScript 7 extension.

1. Open `src/data/site.ts` and run **TypeScript: Enable TypeScript 7** from the Command Palette.
2. Use the extension's TypeScript 7.1 or newer. Allow the Astro and MDX content mappers when prompted in this trusted workspace.
3. Open `src/content/about-us/staff.mdx` and press F12 on `ImageParagraph` to jump to `src/components/ImageParagraph.astro`.

If navigation fails, run `npm run check` to generate Astro's types and reload the VS Code window. The extension provides TypeScript 7 for the editor. npm installs TypeScript 6 for `astro check`, so you don't need to install or switch compiler versions yourself.

Two optional extensions are worth a look. [Tailwind Fold](https://marketplace.visualstudio.com/items?itemName=stivo.tailwind-fold) collapses long class lists, and [Code Spell Checker (cSpell)](https://marketplace.visualstudio.com/items?itemName=streetsidesoftware.code-spell-checker) catches typos while you edit.

## Dependency updates

Dependabot groups monthly minor and patch updates into one pull request per ecosystem (npm and GitHub Actions). Review major upgrades separately.

## Dependency overrides

SVGO 4 and its dependency `css-select` 6 both request `css-what` 7. We override each parent separately so npm 10 also resolves the patched version during `npm ci`. Remove the overrides when both packages support `css-what` 8.1 or newer, then rerun `npm audit` and `npm run build`.
