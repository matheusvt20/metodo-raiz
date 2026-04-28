import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const images = [
  'public/dr-luis-paulo.png',
  'public/raiz-bg-mobile.png',
  'public/images/background-hero.png',
  'public/images/hero-mobile-principal.png',
  'public/images/hero-dr-luis-paulo-cutout.png',
  'public/images/hero-dr-luis-paulo.png',
  'public/images/sessao2.png',
  'public/images/resultado-raiz.png',
  'public/images/problema-ciclo.png',
  'public/images/sintomas-alerta.png',
  'public/images/sintomas-ciclo.png',
  'public/images/quem-sou.png',
  'public/images/modulo-01.png',
  'public/images/modulo-02.png',
  'public/images/modulo-03.png',
  'public/images/modulo-04.png',
  'public/images/modulo-05.png',
  'src/assets/neural-bg.png',
]

for (const image of images) {
  const source = path.join(root, image)
  const target = source.replace(/\.(png|jpe?g)$/i, '.webp')

  await sharp(source)
    .webp({
      quality: 82,
      effort: 6,
      smartSubsample: true,
    })
    .toFile(target)

  const sourceMeta = await sharp(source).metadata()
  const targetMeta = await sharp(target).metadata()
  console.log(`${image} -> ${path.relative(root, target)} (${sourceMeta.width}x${sourceMeta.height}, ${targetMeta.format})`)
}
