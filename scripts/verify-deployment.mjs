import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

export const forestAssets = [
  'forest/reference/layer-base.png',
  'forest/reference/layer-middle.png',
  'forest/reference/layer-front.png',
  'forest/reference/ground.png',
  'forest/reference/dungeon.jpg',
  'fonts/reference/raleway-regular.woff2',
  'fonts/reference/raleway-black.woff2',
];
export const assetMimeType = asset => asset.endsWith('.woff2') ? 'font/woff2' : asset.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
const publicDirectory = new URL('../public/', import.meta.url);

export function vercelOrigin(input) {
  const text = String(input || '').trim();
  const value = text.startsWith('{') ? JSON.parse(text).url : text;
  if (typeof value !== 'string' || !value) throw new Error('The deployment did not return a URL.');
  const url = new URL(value.startsWith('https://') ? value : `https://${value}`);
  if (url.protocol !== 'https:' || !url.hostname.endsWith('.vercel.app') || url.username || url.password || url.search || url.hash || (url.port && url.port !== '443') || url.pathname !== '/') {
    throw new Error('Expected an HTTPS Vercel deployment URL without credentials or a path.');
  }
  return url.origin;
}

export async function verifyForestAssets(base, fetcher = fetch) {
  const origin = vercelOrigin(base);
  const verified = [];
  for (const asset of forestAssets) {
    const local = await readFile(new URL(asset, publicDirectory));
    const expected = createHash('sha256').update(local).digest('hex');
    const response = await fetcher(`${origin}/${asset}?verify=${expected.slice(0, 16)}`, {
      cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(`${asset} returned HTTP ${response.status} at ${origin}. The new forest is not confirmed on this domain.`);
    const mime = assetMimeType(asset);
    if (!response.headers.get('content-type')?.startsWith(mime)) {
      throw new Error(`${asset} returned a page instead of the expected asset. Check the deployment's domain assignment.`);
    }
    const actual = createHash('sha256').update(new Uint8Array(await response.arrayBuffer())).digest('hex');
    if (actual !== expected) throw new Error(`${asset} is different from the local artwork. This domain is serving another version.`);
    verified.push(asset);
  }
  return verified;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    const origin = process.argv[2] || 'https://beyond-bug.vercel.app';
    const assets = await verifyForestAssets(origin);
    console.log(`Verified ${assets.length} matching forest files on ${vercelOrigin(origin)}.`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Deployment verification failed.');
    process.exitCode = 1;
  }
}
