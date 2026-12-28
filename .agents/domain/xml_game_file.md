# Domain: GameInfo XML & GridFS History

## File format

`GameInfo.xml` is stored as a binary container (`backend/src/modules/xml/ts-codec.ts`):
`0x79` MurmurHash2-derived XOR/delta wrapper → 8-byte header (LZ4 magic `04 22 4d 18` +
uncompressed size) → LZ4 raw block (gzip fallback) → `<root>` XML.

Decoded fields are documented in `backend/docs/GameInfo.md` (data-derived, not official) and
`docs/gameinfo.md`: root sections `Zoo`, `TownGround`, `Buildings`, `Trains`, `MapOrders`, `Global`
(2565 vars), encoded as XML attributes, JSON-in-attributes, or `<Var name="..." v="..." t="i|b|d|f"/>`.
`GlobalVars.xml` (`PLXE` magic `50 4C 58 45`) has no working decoder (`backend/docs/GlobalVars.md`).
`LocalInfo` uses `0x79` only, no LZ4; `AWS` token is sensitive, `HSCashOp` is log-only
(`backend/docs/LocalInfo.md`).

## Mutable fields (only these)

- `money` (gold), `moneyCash` (T-Cash), and `GHash` validation hash.
- Amounts are **additive** on the current value; each category goes through an `IResourceUpdater`
  (`backend/src/modules/resources/i-resource-updater.ts`, `resource-updater-registry.ts`,
  `gold-resource-updater.ts`, `tcash-resource-updater.ts`, `xml-resource-updater.ts`).
- Re-encoding must preserve the **original total file size including zero padding**; int32 signed
  cap `2,147,483,647`.

## History & ownership

- `game_files_binary` GridFS bucket stores immutable revisions; `game_files` metadata records
  `userId`, `source` (`upload` / `purchase`), `paymentId`, `cityId`, `gameId`, `townName`.
- `backend/src/modules/xml/xml-update.processor.ts`: owned download → temp file → decode →
  `applyPurchase` → re-encode → new GridFS object; temp dir removed in `finally`; old file untouched.
- Download headers: `application/xml`, `attachment; filename="GameInfo.xml"`,
  `Cache-Control: private, no-store`, `X-Content-Type-Options: nosniff`; other users → `404`.
- `docs/gameinfo.md` warns about `ServerCeReas`/`CeReas` cheat detection (`VAR=experience,
  VAL=2000000000, SVAL=2190009`) and account-ban risk of manual edits. Never touch `experience`,
  `levelup`, `residents`, or `ServerCeReas`/`CeReas`.

## Stale docs

`backend/docs/GameInfo.md`, `GlobalVars.md`, `LocalInfo.md` still mention deleted Python scripts
(`ts_codec.py`, `set_currency.py`, `set_level.py`, `set_residents.py`) and a personal worktree path;
that logic now lives in `backend/src/modules/xml/` and `backend/src/modules/resources/`.
