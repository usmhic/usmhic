# oussama.hichou.me

[![CI](https://github.com/usmhic/usmhic/actions/workflows/ci.yml/badge.svg)](https://github.com/usmhic/usmhic/actions/workflows/ci.yml)
[![Deploy](https://github.com/usmhic/usmhic/actions/workflows/deploy.yml/badge.svg)](https://github.com/usmhic/usmhic/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](../LICENSE)

oussama.hichou.me is the public project studio and documentation site for
[usmhic](https://github.com/usmhic). It is a statically exported Next.js and
Fumadocs app deployed to GitHub Pages.

- `/` is the professional side: open source, research and writing, and career.
- `/gallery/` is the other side: friends, events and travels in pictures, videos and
  accounts. Its button in the header opens after a press and hold. The card has its own button beside it.
- `/card/` is a digital business card. It fits the screen without scrolling. A press
  and hold shows the private details.

Client projects belong on [osas.cloud](https://osas.cloud), never here or in the profile README.
The page is black and white; each project brings its own colour and real screenshots, and
marigold marks the other side. English is at `/`, French, Spanish and Arabic at `/fr/`, `/es/`
and `/ar/`. The Arabic is literary and reads from right to left. Animation respects
reduced-motion settings.

## Structure

| Path | Purpose |
| --- | --- |
| `app/(en)/`, `app/(intl)/[lang]/` | The three pages, in English and in the other languages |
| `app/docs/` and the rest of `app/` | Docs, search, sitemap and robots |
| `components/` | Landing-page sections and shared UI |
| `content/projects.ts` | Open-source projects, research and companies |
| `content/gallery.ts` | Mentions and picture albums |
| `content/site.ts` | Languages, public accounts and search topics |
| `content/text/` | Interface and introduction texts, one file per language |
| `content/docs/` | MDX guides |
| `lib/seo.ts` | Page metadata and structured data |
| `lib/contact.ts` | The sealed contact details |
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
| FreeSolo, LocalM | `docs/images/` in each repository |
| Skadoosh | <https://usmhic.github.io/skadoosh/play/> |
| Apikee | `docs/images/` in `apikee-dev/docs` |

## Add content

- **Photos:** put `.webp`, `.jpg` or `.png` files in `public/ig/<collection>/`, where the
  collection is `friends`, `stages`, `cities`, `coast`, `mountains` or
  `streets`. They appear at the next
  build and the first file, by name or in the album's `order`, is the cover. Name the city in
  the album's `captions`, one per language. Files in `public/ig/<collection>/more/` stay out of
  the page until a visitor presses and holds; they are still public files, in the repository too. A collection without photos shows as a
  placeholder. Rename, add or remove collections in `albums` in `content/gallery.ts`. Remove
  location data from the files first, and never add a private photo: anyone can download what is
  in `public/`.
- **Videos:** add the YouTube id and title to `videos` in `content/gallery.ts` and save its
  picture as `public/videos/<id>.webp` (16:9). YouTube loads only when a visitor presses play.
- **Early career:** press, prizes and posts below the videos, in `early` in `content/gallery.ts`,
  with a 1200 × 750 picture in `public/early/`.
- **Mentions and articles** are short links on the home page: add an entry to `content/mentions.ts`.
  Open the link first and check that it is about the right person.
- **Accounts:** set the `url` in `content/site.ts`. An account without
  a `url` is not shown. It is also added to the structured data.

## Private details

The email and city are sealed in `lib/contact.ts` and shown only after a press and hold
on the home page or the card. They must never appear as text in the repository, the pages or the structured data.
To change them, run `node scripts/seal.mjs '<json>'` and paste the result. This keeps scrapers
away; it is not encryption, so don't seal anything that must stay secret.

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
`content/` (with a text in every language);
presentation belongs in components.

## License

[MIT](../LICENSE) © usmhic
