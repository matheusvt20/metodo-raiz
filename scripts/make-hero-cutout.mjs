import sharp from 'sharp'

const [inputPath, outputPath] = process.argv.slice(2)

if (!inputPath || !outputPath) {
  console.error('usage: node scripts/make-hero-cutout.mjs <input> <output>')
  process.exit(1)
}

const image = sharp(inputPath).ensureAlpha()
const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
const { width, height, channels } = info

const indexFor = (x, y) => (y * width + x) * channels
const visited = new Uint8Array(width * height)
const background = new Uint8Array(width * height)
const queue = new Uint32Array(width * height * 2)

const isNearWhite = (r, g, b) => {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const average = (r + g + b) / 3
  return average >= 236 && max - min <= 32
}

const isSoftEdge = (r, g, b) => {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const average = (r + g + b) / 3
  return average >= 215 && max - min <= 42
}

let head = 0
let tail = 0

const push = (x, y) => {
  queue[tail++] = x
  queue[tail++] = y
}

const visit = (x, y) => {
  const key = y * width + x
  if (visited[key]) return

  visited[key] = 1
  const pixelIndex = indexFor(x, y)
  const r = data[pixelIndex]
  const g = data[pixelIndex + 1]
  const b = data[pixelIndex + 2]

  if (!isNearWhite(r, g, b)) return

  background[key] = 1
  push(x, y)
}

for (let x = 0; x < width; x += 1) {
  visit(x, 0)
  visit(x, height - 1)
}

for (let y = 0; y < height; y += 1) {
  visit(0, y)
  visit(width - 1, y)
}

while (head < tail) {
  const x = queue[head++]
  const y = queue[head++]

  if (x > 0) visit(x - 1, y)
  if (x + 1 < width) visit(x + 1, y)
  if (y > 0) visit(x, y - 1)
  if (y + 1 < height) visit(x, y + 1)
}

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const key = y * width + x
    const pixelIndex = indexFor(x, y)
    const r = data[pixelIndex]
    const g = data[pixelIndex + 1]
    const b = data[pixelIndex + 2]

    if (background[key]) {
      data[pixelIndex + 3] = 0
      continue
    }

    if (!isSoftEdge(r, g, b)) continue

    let touchesBackground = false

    for (let offsetY = -1; offsetY <= 1 && !touchesBackground; offsetY += 1) {
      const nextY = y + offsetY
      if (nextY < 0 || nextY >= height) continue

      for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
        const nextX = x + offsetX
        if (nextX < 0 || nextX >= width) continue
        if (background[nextY * width + nextX]) {
          touchesBackground = true
          break
        }
      }
    }

    if (!touchesBackground) continue

    const average = (r + g + b) / 3
    const alpha = Math.max(18, Math.min(255, Math.round(((255 - average) / 40) * 255)))
    data[pixelIndex + 3] = alpha
  }
}

await sharp(data, { raw: { width, height, channels } }).png().toFile(outputPath)
