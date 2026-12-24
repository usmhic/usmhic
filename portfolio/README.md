# oussama.hichou.me

[![CI](https://github.com/usmhic/usmhic/actions/workflows/ci.yml/badge.svg)](https://github.com/usmhic/usmhic/actions/workflows/ci.yml)
[![Deploy](https://github.com/usmhic/usmhic/actions/workflows/deploy.yml/badge.svg)](https://github.com/usmhic/usmhic/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](../LICENSE)

oussama.hichou.me is the public project studio and documentation site for
[usmhic](https://github.com/usmhic). It is a statically exported Next.js and
Fumadocs app deployed to GitHub Pages.

The home page follows the profile [README](../README.md), section by section:
open source, research, frameworks and tools, contributions, work and ventures,
and proprietary work. The page itself is black and white; each project brings
its own brand colour and real screenshots. English/French and light/dark
preferences persist locally, and animation respects reduced-motion settings.
The page and its scoped styles live in `app/(home)/`.

## Structure

| Path | Purpose |
| --- | --- |
| `app/` | Routes, SEO metadata, docs, search, sitemap, and robots |
| `components/` | Landing-page sections and shared UI |
| `content/projects.ts` | Projects, research, tools, contributions and ventures (en/fr) |
| `content/site.ts` | Interface and introduction texts (en/fr) |
| `content/docs/` | MDX guides |
| `lib/` | Shared site and layout configuration |
| `public/` | Static assets and custom-domain configuration |

The static export has no runtime server or secrets. See
[ARCHITECTURE.md](../ARCHITECTURE.md) for deployment details.

## Add or update a project

1. Add an entry to the right list in `content/projects.ts`, in the order of the
   profile README, and add the same project to that README.
2. Save a 1440 × 900 screenshot as `public/projects/<image>.webp`. For a phone
   view, add `<image>-phone.webp` (390 × 844, or a multiple) and `phone: true`.
3. Link only to public pages: a private repository shows a 404 to visitors.

Where the current pictures come from:

| Pictures | Source |
| --- | --- |
| Moul Ballon, Maalem, Lbeldi | `docs/site/shots/en/` in each repository (demo data) |
| FreeSolo, Skadoosh, LocalM | `docs/images/` in each repository |
| Apikee | `docs/images/` in `apikee-dev/docs` |
| Qudo Ink, Expenn | The app's home page, run locally |
| Avycenna, Kubeuron, Osas Cloud, Taliware | The live home page |
| ECG-KAN | `paper/figures/fig_stages.png` |
| ECG Classification, ECG-Thyroid | Figures saved in each notebook (ECG-Thyroid is cropped to the traces) |

Tool icons in `public/stack/` come from [Devicon](https://devicon.dev) (MIT).

## Quick start

Use the tool versions pinned at the repository root:

```bash
mise install
cd portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:3000>. For a production-equivalent container from the
repository root:

```bash
cp .env.example .env
docker compose up --build
```

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm run types:check` | Generate MDX/route types and run TypeScript |
| `pnpm run lint` | Run ESLint |
| `pnpm run build` | Create the static export in `out/` |
| `pnpm start` | Serve an existing `out/` export |

## Configuration

`NEXT_PUBLIC_APP_URL` sets the canonical public URL.
`NEXT_PUBLIC_GITHUB_PAGES_URL` records the Pages origin. Both are public,
build-time values; this app must never receive runtime secrets.

## Contributing

Read the repository [contribution guide](../CONTRIBUTING.md) and
[agent guide](../AGENTS.md). Site copy and project facts belong in
`content/projects.ts` and `content/site.ts` (with an `en` and `fr` text each);
presentation belongs in components.

## License

[MIT](../LICENSE) © usmhic
