# AGENTS.md — BastianMR.github.io

Personal blog built with AstroPaper, published at <https://bastianmr.github.io>. This is a **public** repository.

## Content isolation (mandatory)

- Everything published from this repo must be **strictly personal**.
- Never reference, quote, paraphrase, or derive content from any work repository, work folder, client engagement, or private/company knowledge base.
- Never include private or work data of any kind: identifiers, monetary amounts, financial or accounting records, client or company names, internal decisions, operational procedures, or infrastructure details.
- When structuring or planning content for this repo, draw **only** from personal sources (this blog, personal notes at a high level, and public references).

## Before publishing content

If `odd/guides/publishing.md` exists in this checkout, read it before writing
anything under `src/content/`: it holds the per-section frontmatter contract,
copy-paste templates, the visibility rules (`draft`, scheduled posts, the private
`idea` status) and the commands that prove an entry is really published.
`src/content.config.ts` stays the source of truth.

## Writing conventions

- Site language is Spanish (`es`). Post bodies are written in Spanish.
- Post frontmatter must match the schema in `src/content.config.ts`: `news` requires
  `title`, `description`, `pubDatetime`, `category` and `source { name, url }`; `posts` requires
  `pubDatetime`, `title`, `description` (`tags` default, `timezone` optional in both).
- News bodies follow the shape in `odd/guides/publishing.md`; the vault routine that writes them is
  `Obsidian/97 IA/routines/publish-news.md`.
- Before finishing a change: run `npm run lint` and `npx prettier --check <changed-file>`.
- Scheduled posts: `entryFilter` (`src/utils/entryFilter.ts`) hides entries whose `pubDatetime` is in the future, so a "future" date means the post builds its OG image but no HTML page. Use a past/current `pubDatetime` to publish.

## Local build on Windows (workaround)

This machine's Application Control policy blocks `node_modules/@astrojs/compiler-binding-win32-x64-msvc/astro.win32-x64-msvc.node`, so `npm run build` fails with "Cannot find native binding". Force the WASI fallback:

```powershell
npm install --no-save --force "@astrojs/compiler-binding-wasm32-wasi@0.4.0"
$env:NAPI_RS_FORCE_WASI = "1"
npm run build
```

The build's final `cp -r dist/pagefind public/` step is Unix-only and fails harmlessly on Windows; CI runs on Linux, so it passes there.
