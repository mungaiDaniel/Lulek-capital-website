#!/usr/bin/env node
// Converts team portraits to responsive WebP.
//
//   node scripts/optimize-team.mjs                 # reads public/assets/team/*.{png,jpg,jpeg}
//   node scripts/optimize-team.mjs --src DIR       # read originals from another folder
//   node scripts/optimize-team.mjs --out DIR       # write the WebP files somewhere else
//
// For each `name.png` it writes `name-480.webp` and `name-960.webp` (width in px, aspect ratio preserved,
// never enlarged). The site's <TeamPhoto> uses them as a srcset and crops to a 3:4 frame with CSS.
import { readdir, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const args = process.argv.slice(2)
const arg = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const SRC = path.resolve(arg('--src', 'public/assets/team'))
const OUT = path.resolve(arg('--out', SRC))
const WIDTHS = [480, 960]
const QUALITY = 78

const isOriginal = (f) => /\.(png|jpe?g)$/i.test(f)

try {
  await stat(SRC)
} catch {
  console.error(`Source folder not found: ${SRC}\nPut the portraits (e.g. fa-lemek-ceo.png) in public/assets/team/ and run again.`)
  process.exit(1)
}

await mkdir(OUT, { recursive: true })
const files = (await readdir(SRC)).filter(isOriginal)
if (files.length === 0) {
  console.error(`No .png/.jpg portraits found in ${SRC}`)
  process.exit(1)
}

let total = 0
for (const file of files) {
  const base = path.parse(file).name
  const input = path.join(SRC, file)
  const { width: srcWidth = 0 } = await sharp(input).metadata()
  for (const w of WIDTHS) {
    const target = path.join(OUT, `${base}-${w}.webp`)
    const info = await sharp(input)
      .rotate() // respect EXIF orientation
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(target)
    total += info.size
    const note = srcWidth && srcWidth < w ? ` (source is only ${srcWidth}px wide, not enlarged)` : ''
    console.log(`${path.relative(process.cwd(), target)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB${note}`)
  }
}
console.log(`Done: ${files.length} portrait(s), ${files.length * WIDTHS.length} files, ${(total / 1024).toFixed(0)} KB total.`)
