# XML Game File Codec & Resource Updates

Use for any change to `GameInfo.xml` decoding, encoding, resource deltas, or GridFS version history.
Authoritative: `backend/README.md`, `backend/SECURITY.md`, `backend/src/modules/xml/`,
`backend/src/modules/resources/`, `backend/docs/GameInfo.md` (field info only; its Python-script
instructions are stale).

## Codec chain (`backend/src/modules/xml/ts-codec.ts`)

1. `0x79` MurmurHash2-derived XOR/delta wrapper.
2. 8-byte header: LZ4 magic `04 22 4d 18` + uncompressed size.
3. LZ4 raw block (gzip fallback).
4. `<root>` XML (sections `Zoo`, `TownGround`, `Buildings`, `Trains`, `MapOrders`, `Global`, …).

**Hard invariants**
- Re-encode preserves the **original total file size including zero padding**.
- 32-bit signed integer cap `2,147,483,647`; overflow must fail closed.
- Only `money` (gold), `moneyCash` (T-Cash), and its `GHash` validation hash may be modified.
- Amounts are **additive** on the current value, never absolute overwrites.
- One `IResourceUpdater` strategy per resource category
  (`backend/src/modules/resources/i-resource-updater.ts`, `resource-updater-registry.ts`:
  `gold-resource-updater.ts`, `tcash-resource-updater.ts`, `xml-resource-updater.ts`).

## Update flow (`backend/src/modules/xml/xml-update.processor.ts`)

1. Download the **owned** file from GridFS (`game_files_binary`); never accept a file from another user.
2. Write to temp dir → decode → `IResourceUpdater.applyPurchase(xml, delta)` → re-encode at original
   length → store a **new** GridFS object (`source: 'purchase'`, `paymentId`).
3. Remove temp files in `finally`. Old GridFS revisions and `game_files` history are immutable.

## Download headers (`backend/src/modules/game-files/game-file.routes.ts`)

`application/xml`, `attachment; filename="GameInfo.xml"`,
`Cache-Control: private, no-store`, `X-Content-Type-Options: nosniff`; unauthorized/cross-user → `404`.

## Verification

```bash
cd backend
npm run typecheck
npm test            # ts-codec + module route tests
```
