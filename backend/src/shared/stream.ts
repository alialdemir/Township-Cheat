import { createHash, type Hash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';
import { AppError } from './errors.js';

/** Streams to a temp file while enforcing the size limit and computing sha256. */
export async function streamToFile(
  source: NodeJS.ReadableStream,
  destinationPath: string,
  maxBytes: number,
  hash: Hash = createHash('sha256'),
): Promise<{ size: number; hash: string }> {
  let size = 0;
  const guard = new Transform({
    transform(chunk: Buffer, _encoding, callback) {
      size += chunk.length;
      if (size > maxBytes) {
        callback(new AppError(413, 'FILE_TOO_LARGE', 'Dosya boyutu 1 GB sinirini asiyor'));
        return;
      }
      hash.update(chunk);
      callback(null, chunk);
    },
  });
  await pipeline(source, guard, createWriteStream(destinationPath));
  return { size, hash: hash.digest('hex') };
}
