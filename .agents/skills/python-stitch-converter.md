# Stitch HTML → Tamagui Converter (`stitch2tamagui.py`)

Tool: `python/stitch2tamagui.py` (banner `stitch2tamagui v15`), stdlib-only Python 3.8+.
Route inventory: `design/stitch-map.json`; conversion rules: `docs/stitch-html-to-components.md`.

## CLI

```bash
python3 python/stitch2tamagui.py --repo .                  # all design/* HTML
python3 python/stitch2tamagui.py design/* --repo .         # selected files into the repo (.bak backups)
python3 python/stitch2tamagui.py design/code.html          # into ./stitch-out
python3 python/stitch2tamagui.py design/code.html --repo . --feature <route>
python3 python/stitch2tamagui.py design/code.html --repo . --no-ai
```

Optional local Ollama (`OLLAMA_HOST`, default `--model qwen3.5:4b`) is used **only** for custom
`<script>` behaviors; `--no-ai` disables it.

## Behavior to preserve

- Rule-based `html.parser` conversion of Stitch Tailwind HTML → `@my/ui` (`Core`/`Common`/`<Feature>`)
  sections + `clients/packages/app/features/<feature>/<feature>-page.tsx` +
  `clients/apps/next/app/<route>/page.tsx`; emits `.stitch.json` sidecars.
- Never generates `Header`/`Footer`; Turkish section IDs/titles → English slugs via `ALIASES`,
  `TR_PHRASES`, `TR_WORDS`; strips `light-`/`dark-` prefixes (`strip_theme`); maps typography to
  `Core.T v=... tone=...`; extracts base64 images to `clients/apps/next/public/icons/`.
- `--repo .` writes with `.bak` backups; never delete raw `design/` HTML referenced by
  `design/stitch-map.json`.

## Rules

- Keep stdlib-only (no third-party imports); generated code must satisfy
  `.agents/rules/tailwind-v4-tamagui-v3.md` and `.agents/rules/dual-platform-routes.md`.
- Verify output with `yarn biome check ...`, `yarn tsc --noEmit -p apps/next/tsconfig.json`,
  `yarn build` from `clients/` (a Next + Expo route pair is still required manually for Expo parity).
