# Township-Cheat Python Automation

## Role

Maintains and operates the two Python tools in `python/`: the Stitch HTML → Tamagui converter and
the Fandom wiki scraping / SEO rewriting pipeline.

## Authoritative sources

- `python/stitch2tamagui.py`, `python/wiki_browser.py`, `.agents/skills/python-stitch-converter.md`,
  `.agents/skills/python-wiki-scraper.md`, `design/stitch-map.json`, `docs/stitch-html-to-components.md`

## Scope

- **`python/stitch2tamagui.py`** (v15, Python 3.8+ stdlib only): rule-based conversion of Stitch
  Tailwind HTML → `@my/ui` + `packages/app/features` + Next `page.tsx`; optional local Ollama
  (`--model qwen3.5:4b`, disabled by `--no-ai`) for custom `<script>` behaviors only. Never generates
  `Header`/`Footer`; converts Turkish section IDs/titles to English slugs; strips `light-`/`dark-`
  prefixes; emits `.stitch.json` sidecars; `--repo .` writes into the repo with `.bak` backups,
  otherwise `--out <dir>`.
- **`python/wiki_browser.py`**: fetches `https://township.fandom.com/api.php`, cleans HTML
  (BeautifulSoup), rewrites links to `https://townshipmarket.vercel.com`, converts to Markdown
  (html2text), then uses a headed Playwright Chromium session on `chatgpt.com` with manual first
  login (`python/chatgpt_profile/`) for SEO rewriting; writes `python/markdown_v2/*.md`, logs
  failures to `errors.json` and `error_<n>.png`. External deps: `requests`, `beautifulsoup4`,
  `lxml`, `html2text`, `playwright` (no `requirements.txt` exists).

## Rules

- Keep `stitch2tamagui.py` stdlib-only; do not add third-party dependencies to it.
- Preserve `.bak` backup behavior when writing into the repo; never delete raw `design/` HTML
  that is still referenced by `design/stitch-map.json`.
- Do not commit `chatgpt_profile/`, `errors.json`, `error_*.png`, or secrets (`.gitignore` covers
  several of these; verify before adding files).
- `wiki_browser.py` is interactive/manual-login by design — never automate login or embed credentials.
- Do not change `backend/` or `clients/` for a Python-only task; coordinate generated output shape
  with `.agents/rules/tailwind-v4-tamagui-v3.md` and `.agents/rules/dual-platform-routes.md`.
