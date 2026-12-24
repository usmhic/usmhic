# Changelog

Notable changes to the profile and oussama.hichou.me site are recorded here. This
project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Fixed project pictures covering the top of the home page on screens wider than about 1500 px.
- Arabic, in a literary voice and right to left, with titles in a Maghribi-Andalusi hand, and
  Spanish. Each language has its own address,
  so search engines can list them: `/`, `/fr/`, `/es/` and `/ar/`.
- A digital card at `/card/`: one screen with quick links and a QR code. A press and hold
  shows the email and a contact file.
- The gallery opens with collections for friends, events, travel and photography, placeholders until their photos are added. It then shows NASA Space Apps and NetComDays videos, played in place, and links to
  YouTube, Instagram and X. Pictures are read from
  `public/ig/`, with travel photos captioned with their city; more appear after a press and hold.
  An early career section below the videos shows the El Faro portrait, Space Apps and the Oujda bootcamp. Its button in the header opens after a press and hold.
- Press and articles as short links in the research section of the home page.
- Structured data, a share picture for each page, and language links in the sitemap.

### Security

- Updated Next.js, `serve` and other packages with known vulnerabilities, and removed a package
  cache file that had been committed.
- The email address is no longer in the pages or the scripts as text. It appears after a press
  and hold, and can be hidden again.

### Removed

- The gallery's placeholder trips and pictures, and its access code with the
  `NEXT_PUBLIC_GALLERY_ACCESS_HASH` setting.

### Changed

- Redesigned the portfolio home page around the profile README: open source,
  research and companies, each project in its own colours, with a menu on phones and tablets.
- Replaced every project picture with a current screenshot or figure.
- Links now lead only to public pages: removed the private Skadoosh repository
  and App Store search links, and added project websites, docs and slides.
- Research is a short description of its scope with links to the repositories.
- The home page lists the companies Oussama works or has worked for. The tools
  and contributions lists are gone; client projects live on osas.cloud.
- The light theme is now the default; the dark theme is one click away.

- Unified repository documentation, automation, metadata, and local container setup.
