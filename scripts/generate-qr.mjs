import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import QRCode from 'qrcode'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const outDir = path.join(root, 'qr-output')

const url = process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://votre-site.vercel.app'

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

const svg = await QRCode.toString(url, { type: 'svg', margin: 2, width: 512, errorCorrectionLevel: 'H' })
const svgPath = path.join(outDir, 'malick-side-quest-qr.svg')
fs.writeFileSync(svgPath, svg)

await QRCode.toFile(path.join(outDir, 'malick-side-quest-qr.png'), url, {
  width: 1024,
  margin: 2,
  errorCorrectionLevel: 'H',
})

console.log(`QR généré pour : ${url}`)
console.log(`  ${svgPath}`)
console.log(`  ${path.join(outDir, 'malick-side-quest-qr.png')}`)