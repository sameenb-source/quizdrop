// downloadPng.js
// Uses the browser Canvas API to render a shareable collectible card.
// No external dependencies. Works fully client-side.

const CARD_W = 1080
const CARD_H = 1080

/**
 * Draw a 1080×1080 collectible card and trigger a PNG download.
 *
 * @param {object} params
 * @param {string} params.userName      - Text entered by the user
 * @param {string} params.resultName    - e.g. "Lay's Magic Masala"
 * @param {string} params.resultTagline - Short tagline
 * @param {string} params.quizTitle     - e.g. "Which Indian Chips Packet Are You?"
 * @param {string} params.resultColor   - Hex color for the result
 * @param {string|null} params.imageUrl - URL of result image (null = skip)
 */
export async function downloadResultCard({
  userName,
  resultName,
  resultTagline,
  quizTitle,
  resultColor,
  imageUrl,
}) {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')

  // ── 1. Background gradient ────────────────────────────────────────────────
  const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H)
  grad.addColorStop(0, lighten(resultColor, 0.85))
  grad.addColorStop(1, lighten(resultColor, 0.6))
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  // ── 2. Decorative blobs ───────────────────────────────────────────────────
  drawBlob(ctx, CARD_W * 0.85, CARD_H * 0.12, 220, resultColor, 0.15)
  drawBlob(ctx, CARD_W * 0.1, CARD_H * 0.88, 180, resultColor, 0.12)

  // ── 3. Top badge: "QuizDrop" ──────────────────────────────────────────────
  const BADGE_H = 72
  const BADGE_W = 260
  const BADGE_X = (CARD_W - BADGE_W) / 2
  const BADGE_Y = 60
  ctx.fillStyle = resultColor
  roundRect(ctx, BADGE_X, BADGE_Y, BADGE_W, BADGE_H, 36)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 36px "DM Sans", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('QuizDrop ✨', CARD_W / 2, BADGE_Y + 46)

  // ── 4. Quiz title ─────────────────────────────────────────────────────────
  ctx.fillStyle = '#333333'
  ctx.font = '32px "DM Sans", sans-serif'
  ctx.textAlign = 'center'
  wrapText(ctx, quizTitle, CARD_W / 2, 196, CARD_W - 120, 44)

  // ── 5. Image or color square ──────────────────────────────────────────────
  const IMG_SIZE = 340
  const IMG_X = (CARD_W - IMG_SIZE) / 2
  const IMG_Y = 280

  if (imageUrl) {
    try {
      const img = await loadImage(imageUrl)
      // Clip to rounded rect
      ctx.save()
      roundRect(ctx, IMG_X, IMG_Y, IMG_SIZE, IMG_SIZE, 24)
      ctx.clip()
      ctx.drawImage(img, IMG_X, IMG_Y, IMG_SIZE, IMG_SIZE)
      ctx.restore()
    } catch {
      drawColorSquare(ctx, IMG_X, IMG_Y, IMG_SIZE, resultColor)
    }
  } else {
    drawColorSquare(ctx, IMG_X, IMG_Y, IMG_SIZE, resultColor)
  }

  // ── 6. "[Name] is..." label ───────────────────────────────────────────────
  const nameY = IMG_Y + IMG_SIZE + 64
  ctx.fillStyle = '#555555'
  ctx.font = '36px "DM Sans", sans-serif'
  ctx.textAlign = 'center'
  const nameLabel = userName ? `${userName} is...` : 'You are...'
  ctx.fillText(nameLabel, CARD_W / 2, nameY)

  // ── 7. Result name (big, bold, colored) ───────────────────────────────────
  ctx.fillStyle = resultColor
  ctx.font = 'bold 68px "Syne", "DM Sans", sans-serif'
  ctx.textAlign = 'center'
  wrapText(ctx, resultName, CARD_W / 2, nameY + 80, CARD_W - 100, 80)

  // ── 8. Tagline ────────────────────────────────────────────────────────────
  const taglineY = nameY + 80 + lineCount(resultName, ctx, CARD_W - 100, 'bold 68px "Syne", "DM Sans", sans-serif') * 84 + 12
  ctx.fillStyle = '#444444'
  ctx.font = 'italic 30px "DM Sans", sans-serif'
  ctx.textAlign = 'center'
  wrapText(ctx, `"${resultTagline}"`, CARD_W / 2, taglineY, CARD_W - 160, 40)

  // ── 9. Download ───────────────────────────────────────────────────────────
  const filename = `${(userName || 'my').replace(/\s+/g, '-').toLowerCase()}-quizdrop-result.png`
  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png')
  link.click()
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function drawColorSquare(ctx, x, y, size, color) {
  ctx.save()
  roundRect(ctx, x, y, size, size, 24)
  ctx.fillStyle = color
  ctx.fill()
  // Draw a subtle star/sparkle in the middle as placeholder decoration
  ctx.fillStyle = 'rgba(255,255,255,0.35)'
  ctx.font = `${size * 0.5}px serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('✨', x + size / 2, y + size / 2)
  ctx.textBaseline = 'alphabetic'
  ctx.restore()
}

function drawBlob(ctx, cx, cy, r, color, alpha) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
  ctx.restore()
}

function lighten(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, Math.round(((num >> 16) & 0xff) + (255 - ((num >> 16) & 0xff)) * amount))
  const g = Math.min(255, Math.round(((num >> 8) & 0xff) + (255 - ((num >> 8) & 0xff)) * amount))
  const b = Math.min(255, Math.round((num & 0xff) + (255 - (num & 0xff)) * amount))
  return `rgb(${r},${g},${b})`
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ')
  let line = ''
  let currentY = y
  words.forEach((word, i) => {
    const testLine = line + (line ? ' ' : '') + word
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line, x, currentY)
      line = word
      currentY += lineHeight
    } else {
      line = testLine
    }
  })
  ctx.fillText(line, x, currentY)
}

function lineCount(text, ctx, maxWidth, font) {
  const saved = ctx.font
  ctx.font = font
  const words = text.split(' ')
  let line = ''
  let count = 1
  words.forEach((word, i) => {
    const testLine = line + (line ? ' ' : '') + word
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      line = word
      count++
    } else {
      line = testLine
    }
  })
  ctx.font = saved
  return count
}
