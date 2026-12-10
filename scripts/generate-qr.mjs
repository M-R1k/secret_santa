import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import QRCode from 'qrcode'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const outDir = path.join(root, 'qr-output')

const urlArg = process.argv[2]
const url =
  urlArg ||
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  'https://votre-site.vercel.app'

if (urlArg === '--help' || urlArg === '-h') {
  console.log('Usage: npm run generate-qr -- https://ton-url.vercel.app')
  process.exit(0)
}

if (url.includes('votre-site') || url.includes('votre-url')) {
  console.error('Erreur : indique l’URL Vercel (Domains) en argument ou via SITE_URL.')
  console.error('Exemple : npm run generate-qr -- https://secret-santa-xxx.vercel.app')
  process.exit(1)
}

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

const qrSvg = await QRCode.toString(url, {
  type: 'svg',
  margin: 1,
  width: 280,
  errorCorrectionLevel: 'H',
  color: { dark: '#202521', light: '#F1E7D2' },
})

const qrInner = qrSvg.replace(/<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

const printCard = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="105mm" height="148mm" viewBox="0 0 420 594">
  <rect width="420" height="594" fill="#F1E7D2"/>
  <rect x="16" y="16" width="388" height="562" fill="none" stroke="#B89B72" stroke-width="4"/>
  <rect x="24" y="24" width="372" height="546" fill="none" stroke="#263E35" stroke-width="2"/>
  <text x="210" y="56" text-anchor="middle" fill="#263E35" font-family="monospace" font-size="11" letter-spacing="1">SIDE QUEST DLC</text>
  <text x="210" y="82" text-anchor="middle" fill="#202521" font-family="Georgia, serif" font-size="16" font-weight="bold">Malick's Starter Pack</text>
  <text x="210" y="102" text-anchor="middle" fill="#B89B72" font-family="sans-serif" font-size="10">Scanne pour ouvrir l'inventaire</text>
  <svg x="70" y="120" width="280" height="280" viewBox="0 0 280 280">${qrInner}</svg>
  <text x="210" y="430" text-anchor="middle" fill="#263E35" font-family="monospace" font-size="8">${url.replace(/^https?:\/\//, '').slice(0, 48)}</text>
  <text x="210" y="460" text-anchor="middle" fill="#B89B72" font-family="sans-serif" font-size="9" font-style="italic">Objet 06 — The Secret Quest</text>
  <text x="210" y="548" text-anchor="middle" fill="#202521" font-family="monospace" font-size="9">★ Bonne exploration ★</text>
</svg>
`

const svgPath = path.join(outDir, 'malick-side-quest-qr.svg')
fs.writeFileSync(svgPath, qrSvg)

const printPath = path.join(outDir, 'malick-side-quest-print-card.svg')
fs.writeFileSync(printPath, printCard)

const pngPath = path.join(outDir, 'malick-side-quest-qr.png')
await QRCode.toFile(pngPath, url, {
  width: 1024,
  margin: 2,
  errorCorrectionLevel: 'H',
  color: { dark: '#202521', light: '#F1E7D2' },
})

const printPngPath = path.join(outDir, 'malick-side-quest-print-card.png')
await QRCode.toFile(printPngPath, url, {
  width: 800,
  margin: 2,
  errorCorrectionLevel: 'H',
  color: { dark: '#202521', light: '#F1E7D2' },
})

console.log(`QR généré pour : ${url}`)
console.log(`  ${svgPath}`)
console.log(`  ${pngPath}`)
console.log(`  ${printPath}  ← carte A6 à imprimer`)
console.log(`  ${printPngPath}`)