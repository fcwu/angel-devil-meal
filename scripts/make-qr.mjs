// 產生網頁的 QR Code（public/qr.svg）。網址改了就改這裡，再跑 npm run qr
import QRCode from 'qrcode'
import { writeFile } from 'node:fs/promises'

const SITE_URL = 'https://meal.dorowu.cc'

const svg = await QRCode.toString(SITE_URL, {
  type: 'svg',
  errorCorrectionLevel: 'M',
  margin: 1,
  color: { dark: '#2b2d33', light: '#ffffff' },
})
await writeFile(new URL('../public/qr.svg', import.meta.url), svg)
console.log('public/qr.svg ->', SITE_URL)
