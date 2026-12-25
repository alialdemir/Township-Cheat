import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AppError } from '../../shared/errors.js';
import { extractGameProfile } from './profile-extractor.js';

const baseXml = (inner = '') =>
  Buffer.from(
    `<root><Global>` +
      `<Var name="cityId" v="nQIbuEajZs"/>` +
      `<Var name="gameId" v="04052025-161113-m34ReRpC"/>` +
      `<Var name="townName" v="Ali&#39;s Town"/>` +
      `<Var name="MyClanId" v=""/>` +
      inner +
      `</Global></root>`,
  );

describe('extractGameProfile', () => {
  it('extracts mandatory fields and leaves empty clan as null', () => {
    assert.deepEqual(extractGameProfile(baseXml()), {
      cityId: 'nQIbuEajZs',
      gameId: '04052025-161113-m34ReRpC',
      townName: "Ali's Town",
      clanName: null,
      clanId: null,
    });
  });

  it('extracts the player own clan from MyClan / MyClanId', () => {
    const xml = baseXml(
      '<Var name="MyClanId" v="zJTi84Cm6P"/>' +
        '<MyClan id="zJTi84Cm6P" name="Example Clan"/>',
    );
    assert.deepEqual(extractGameProfile(xml), {
      cityId: 'nQIbuEajZs',
      gameId: '04052025-161113-m34ReRpC',
      townName: "Ali's Town",
      clanName: 'Example Clan',
      clanId: 'zJTi84Cm6P',
    });
  });

  it('rejects missing mandatory fields with 400', () => {
    const xml = Buffer.from('<root><Global><Var name="cityId" v="abc"/></Global></root>');
    assert.throws(() => extractGameProfile(xml), (err: unknown) =>
      err instanceof AppError && err.statusCode === 400 && err.code === 'MISSING_GAME_ID');
  });

  it('rejects content that is not a GameInfo XML', () => {
    assert.throws(() => extractGameProfile(Buffer.from('hello world')), (err: unknown) =>
      err instanceof AppError && err.code === 'INVALID_XML');
  });
});
