// Run with node scripts/optimize-hero.mjs after replacing a local hero master.
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const photos = [
  ['bridge', 'aerial-view-of-cars-crossing-a-bridge-over-water.jpg', 0.10],
  ['planning', 'professional-man-examining-blueprints-in-a-modern.jpg', 0.60],
  ['facade', 'hero-curved-facade.jpg', 0.50],
  ['partnership', 'businessmen-shaking-hands-in-office-building.jpg', 0.42],
];

const manifest = {};
await mkdir('public/images/hero', { recursive: true });
for (const [name, file, focus] of photos) {
  const source = sharp('hero-originals/' + file);
  const { width, height } = await source.metadata();
  // Match object-position on narrow screens while discarding off-screen pixels.
  const square = source.clone().extract({
    left: Math.round((width - height) * focus), top: 0, width: height, height,
  });
  async function encode(input, size, variant) {
    const bytes = await input.resize({ width: size, withoutEnlargement: true })
      .webp({ quality: 85, effort: 5, smartSubsample: true }).toBuffer();
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 10);
    const url = '/images/hero/' + name + '-' + variant + '-' + hash + '.webp';
    await writeFile('public' + url, bytes);
    console.log(url, bytes.length, 'bytes');
    return url;
  }
  const mobile = await encode(square, 1280, 'mobile');
  const desktop = await encode(source.clone(), 1920, 'desktop');
  const wide = width > 1920 ? await encode(source.clone(), 2880, 'wide') : desktop;
  manifest[name] = { mobile, desktop, wide };
}
await writeFile('src/lib/hero-images.json', JSON.stringify(manifest, null, 2) + '\n');
