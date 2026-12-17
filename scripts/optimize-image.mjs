// Convert a photo to an optimized WebP for the site.
//
// Usage: node scripts/optimize-image.mjs <input> <output.webp> [targetWidth]
//
// Accepts JPEG, PNG, WebP, and iPhone HEIC/HEIF. Large sources are
// downscaled to targetWidth (default 1920). Small sources are upscaled with
// Lanczos resampling plus light sharpening, which looks cleaner on large
// screens than letting the browser stretch the image. Upscaling cannot add
// real detail: an original high-resolution photo is always better.
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import heicConvert from 'heic-convert'
import sharp from 'sharp'

const [input, output, widthArg] = process.argv.slice(2)
if (!input || !output) {
  console.error('Usage: node scripts/optimize-image.mjs <input> <output.webp> [targetWidth]')
  process.exit(1)
}

const targetWidth = Number(widthArg ?? 1920)

// sharp's prebuilt binaries can't decode HEVC, so decode HEIC to a lossless PNG first
let source = await readFile(input)
if (['.heic', '.heif'].includes(extname(input).toLowerCase())) {
  source = Buffer.from(await heicConvert({ buffer: source, format: 'PNG' }))
}

const { width = 0 } = await sharp(source).metadata()
let pipeline = sharp(source).rotate() // respect EXIF orientation

if (width < targetWidth) {
  pipeline = pipeline
    .resize({ width: targetWidth, kernel: sharp.kernel.lanczos3 })
    .sharpen({ sigma: 0.8, m1: 0.6, m2: 1.5 })
} else if (width > targetWidth) {
  pipeline = pipeline.resize({ width: targetWidth, kernel: sharp.kernel.lanczos3 })
}

const info = await pipeline.webp({ quality: 88, effort: 6, smartSubsample: true }).toFile(output)

console.log(
  `${input} (${width}px) -> ${output} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`,
)
