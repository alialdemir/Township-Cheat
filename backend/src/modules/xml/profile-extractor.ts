import { badRequest } from '../../shared/errors.js';

export interface GameProfileIdentity {
  cityId: string;
  gameId: string;
  townName: string;
  clanName: string | null;
  clanId: string | null;
}

const MAX_FIELD_LENGTH = 256;
const SAFE_ID = /^[A-Za-z0-9_-]{1,256}$/;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function decodeXmlText(raw: string): string {
  return Buffer.from(raw, 'latin1')
    .toString('utf8')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}

function findVar(xmlText: string, name: string): string | null {
  const m = new RegExp(`<Var\\s+name="${escapeRegExp(name)}"\\s+v="([^"]*)"`).exec(xmlText);
  return m ? decodeXmlText(m[1]) : null;
}

function findTagAttribute(xmlText: string, tag: string, attr: string): string | null {
  const tagMatch = new RegExp(`<${escapeRegExp(tag)}\\b[^>]*>`).exec(xmlText);
  if (!tagMatch) return null;
  const attrMatch = new RegExp(`\\b${escapeRegExp(attr)}="([^"]*)"`).exec(tagMatch[0]);
  return attrMatch ? decodeXmlText(attrMatch[1]) : null;
}

function cleanOptional(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed === 'NOTCLAN' || trimmed.length > MAX_FIELD_LENGTH) return null;
  return trimmed;
}

function firstNonEmpty(...values: (string | null | undefined)[]): string | null {
  for (const value of values) {
    const cleaned = cleanOptional(value);
    if (cleaned) return cleaned;
  }
  return null;
}

/** Basic structural validation of the decoded XML before extracting identity fields. */
export function assertValidGameInfoXml(xml: Buffer): void {
  // GameInfo.xml decoded output may end with a NUL terminator from the C++ codec.
  const text = xml.toString('latin1').replace(/\0+$/, '').trimStart();
  if (!text.startsWith('<root') || !text.includes('<Global') || !text.includes('</Global>')) {
    throw badRequest('Dosya gecerli bir GameInfo.xml degil', 'INVALID_XML');
  }
}

/**
 * Extracts city identity from decoded GameInfo.xml.
 *
 * `cityId`, `gameId` and `townName` are mandatory. Clan fields are optional:
 * players without a clan legitimately have empty `MyClanId`/`MyClan name`.
 */
export function extractGameProfile(xml: Buffer): GameProfileIdentity {
  assertValidGameInfoXml(xml);
  const text = xml.toString('latin1');

  const cityId = findVar(text, 'cityId');
  const gameId = findVar(text, 'gameId');
  const townName = findVar(text, 'townName');

  if (!cityId || !SAFE_ID.test(cityId)) {
    throw badRequest("Zorunlu 'cityId' alani eksik veya gecersiz", 'MISSING_CITY_ID');
  }
  if (!gameId || !SAFE_ID.test(gameId)) {
    throw badRequest("Zorunlu 'gameId' alani eksik veya gecersiz", 'MISSING_GAME_ID');
  }
  if (!townName || townName.length > MAX_FIELD_LENGTH || /[\x00-\x1f]/.test(townName)) {
    throw badRequest("Zorunlu 'townName' alani eksik veya gecersiz", 'MISSING_TOWN_NAME');
  }

  // Player's own clan: MyClanId / <MyClan name="..."> (fallback to Var clanId/clanName).
  const clanId = firstNonEmpty(
    findVar(text, 'MyClanId'),
    findTagAttribute(text, 'MyClan', 'id'),
    findVar(text, 'clanId'),
  );
  const clanName = firstNonEmpty(
    findTagAttribute(text, 'MyClan', 'name'),
    findVar(text, 'clanName'),
  );

  return { cityId, gameId, townName, clanName, clanId };
}
