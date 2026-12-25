/**
 * Township currency update: only `money` (Gold) and `moneyCash` (T-Cash),
 * plus the `GHash` integrity value derived from `moneyCash`.
 *
 * Purchases are additive: existing value + package amount (+ bonus).
 */

export const MAX_INT32 = 2_147_483_647;
export const MIN_INT32 = -2_148_364_808;

export interface CurrencyState {
  gold: number;
  tcash: number;
  ghash: number;
}

export interface ResourceDelta {
  gold?: number;
  tcash?: number;
}

export interface CurrencyUpdateResult {
  xml: Buffer;
  before: CurrencyState;
  after: CurrencyState;
}

const u32 = (v: number): number => v >>> 0;

function signed32(v: number): number {
  const x = u32(v);
  return x >= 0x80000000 ? x - 0x100000000 : x;
}

/** Integrity hash the game expects for `moneyCash` (ported from set_currency.get_ghash). */
export function getGHash(moneyCash: number): number {
  const h = 0x5bd1e995;
  const ha1 = u32(Math.imul(h, moneyCash));
  const v1 = u32(Math.imul(h, u32(ha1 ^ (ha1 >>> 24)))) ^ 0x81504308;
  const v13 = u32(Math.imul(h, u32(v1 ^ (v1 >>> 13))));
  const v2 = u32(v13 ^ (v13 >>> 15));
  return signed32(v2);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Latin1 keeps a 1:1 byte mapping so unrelated XML bytes are never altered. */
function toBytes(text: string): Buffer {
  return Buffer.from(text, 'latin1');
}

export function getVar(xml: Buffer, name: string): number | null {
  const text = xml.toString('latin1');
  const m = new RegExp(`<Var name="${escapeRegExp(name)}" v="(-?\\d+)"`).exec(text);
  return m ? Number(m[1]) : null;
}

/** Replaces only the `v` attribute, preserving `t="i"` and every other attribute. */
export function setVar(
  xml: Buffer,
  name: string,
  value: number,
): { xml: Buffer; previous: number | null } {
  const text = xml.toString('latin1');
  const pattern = new RegExp(`(<Var name="${escapeRegExp(name)}" v=")(-?\\d+)(")`);
  const m = pattern.exec(text);
  if (!m) return { xml, previous: null };
  const previous = Number(m[2]);
  const updated =
    text.slice(0, m.index) + m[1] + String(value) + m[3] + text.slice(m.index + m[0].length);
  return { xml: toBytes(updated), previous };
}

export function readCurrency(xml: Buffer): CurrencyState {
  const gold = getVar(xml, 'money');
  const tcash = getVar(xml, 'moneyCash');
  const ghash = getVar(xml, 'GHash');
  if (gold === null || tcash === null || ghash === null) {
    const missing = [
      gold === null ? 'money' : null,
      tcash === null ? 'moneyCash' : null,
      ghash === null ? 'GHash' : null,
    ].filter(Boolean);
    throw new Error(`Zorunlu XML alanlari eksik: ${missing.join(', ')}`);
  }
  return { gold, tcash, ghash };
}

function assertInt32(name: string, value: number): void {
  if (!Number.isSafeInteger(value) || value < MIN_INT32 || value > MAX_INT32) {
    throw new Error(`${name} 32-bit sinirini asiyor: ${value}`);
  }
}

/**
 * Adds the given deltas to the existing currency values and recomputes GHash
 * only when T-Cash changes. Every other XML byte stays untouched.
 */
export function applyResourceDelta(xml: Buffer, delta: ResourceDelta): CurrencyUpdateResult {
  const before = readCurrency(xml);
  const goldDelta = delta.gold ?? 0;
  const tcashDelta = delta.tcash ?? 0;
  if (!Number.isSafeInteger(goldDelta) || !Number.isSafeInteger(tcashDelta)) {
    throw new Error('Kaynak miktarlari tam sayi olmali');
  }
  if (goldDelta < 0 || tcashDelta < 0) {
    throw new Error('Satin alma miktari negatif olamaz');
  }

  const nextGold = before.gold + goldDelta;
  const nextTcash = before.tcash + tcashDelta;
  assertInt32('money', nextGold);
  assertInt32('moneyCash', nextTcash);

  let updated = xml;
  if (goldDelta > 0) {
    const r = setVar(updated, 'money', nextGold);
    if (r.previous === null) throw new Error("'money' alani bulunamadi");
    updated = r.xml;
  }

  let nextGhash = before.ghash;
  if (tcashDelta > 0) {
    const r = setVar(updated, 'moneyCash', nextTcash);
    if (r.previous === null) throw new Error("'moneyCash' alani bulunamadi");
    updated = r.xml;
    nextGhash = getGHash(nextTcash);
    const h = setVar(updated, 'GHash', nextGhash);
    if (h.previous === null) throw new Error("'GHash' alani bulunamadi");
    updated = h.xml;
  }

  return {
    xml: updated,
    before,
    after: { gold: nextGold, tcash: nextTcash, ghash: nextGhash },
  };
}
