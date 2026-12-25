import { decodeBuffer, encodeBuffer } from './ts-codec.js';
import { applyResourceDelta, type CurrencyState, type ResourceDelta } from './resource-updater.js';

export interface XmlEngine {
  decode(encodedFile: Buffer): Buffer;
  encode(xml: Buffer, totalLength: number): Buffer;
  addResources(encodedFile: Buffer, delta: ResourceDelta): {
    encodedFile: Buffer;
    before: CurrencyState;
    after: CurrencyState;
  };
}

/**
 * Single entry point for all GameInfo.xml transformations. Pure and storage-agnostic:
 * no filesystem paths, no MongoDB, no HTTP concerns.
 */
export class GameInfoXmlEngine implements XmlEngine {
  decode(encodedFile: Buffer): Buffer {
    return decodeBuffer(encodedFile);
  }

  encode(xml: Buffer, totalLength: number): Buffer {
    return encodeBuffer(xml, totalLength);
  }

  addResources(encodedFile: Buffer, delta: ResourceDelta) {
    const xml = this.decode(encodedFile);
    const { xml: updatedXml, before, after } = applyResourceDelta(xml, delta);
    return {
      encodedFile: this.encode(updatedXml, encodedFile.length),
      before,
      after,
    };
  }
}
