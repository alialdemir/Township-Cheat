# Fandom Wiki Scraping & SEO Rewriting (`wiki_browser.py`)

Tool: `python/wiki_browser.py` (run from `python/`: `python3 wiki_browser.py`, no CLI args).
External deps (no `requirements.txt` exists): `requests`, `beautifulsoup4`, `lxml`, `html2text`,
`playwright`.

## Pipeline

1. Read `python/urls.json` (JSON array of `{href, title}`); `SKIP_EXISTING=True` skips already
   generated files in `python/markdown_v2/`.
2. Fetch `https://township.fandom.com/api.php` (`action=parse`, `prop=text`), clean with BeautifulSoup
   (`#mw-content-text`), rewrite Fandom links to `https://townshipmarket.vercel.com`, convert to
   Markdown with `html2text`.
3. Drive a **persistent, headed Playwright Chromium** session on `https://chatgpt.com/` with manual
   first login (`python/chatgpt_profile/`), paste `SEO_PROMPT` in `MAX_CHARS=4000` chunks
   (`TARGET_CHARS≈7500`), extract fenced ````text` blocks, write `python/markdown_v2/<name>.md`.
4. Failures logged to `python/errors.json` and `python/error_<n>.png`; `python/parcalar/` holds
   pre-chunked wiki parts (`<year>_<Updates|Decorations>_<n>_<total>.md`).

## Rules

- Manual login by design: never automate login or put credentials in code or `urls.json`.
- Do not commit `python/chatgpt_profile/`, `errors.json`, `error_*.png`, or `urls copy.json`
  operational artifacts; check `git status` before committing generated output.
- `SKIP_EXISTING=True` protects the `markdown_v2/` corpus; change it deliberately only for a full
  regeneration.
- Coordinate any target URL / link rewrite changes with `clients/packages/app/features/wiki/`
  and `clients/packages/ui/src/components/wiki/`.
