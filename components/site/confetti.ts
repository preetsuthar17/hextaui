const tokens = [
  "--success",
  "--info",
  "--warning",
  "--brand",
  "--chart-2",
  "--chart-4",
]

function burstConfetti(origin: Element) {
  const canvas = document.createElement("canvas")
  const context = canvas.getContext("2d")
  if (!context) return
  const styles = getComputedStyle(document.documentElement)
  const colors = tokens.map((token) => styles.getPropertyValue(token).trim())
  const width = window.innerWidth
  const height = window.innerHeight
  const ratio = Math.min(window.devicePixelRatio, 2)
  const rect = origin.getBoundingClientRect()

  canvas.width = width * ratio
  canvas.height = height * ratio
  canvas.className = "confetti"
  canvas.setAttribute("aria-hidden", "true")
  document.body.append(canvas)

  const pieces = Array.from({ length: 80 }, (_, index) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2
    const speed = 420 + Math.random() * 620
    return {
      x: rect.left + rect.width / 2,
      y: rect.top,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      turn: Math.random() * 6,
      spin: (Math.random() - 0.5) * 16,
      color: colors[index % colors.length],
    }
  })
  const start = performance.now()
  let last = start

  function draw(now: number) {
    const delta = Math.min((now - last) / 1000, 0.05)
    const age = (now - start) / 1000
    last = now
    if (age > 1.9) {
      canvas.remove()
      return
    }
    context!.setTransform(ratio, 0, 0, ratio, 0, 0)
    context!.clearRect(0, 0, width, height)
    context!.globalAlpha = Math.min(1, (1.9 - age) * 3)
    for (const piece of pieces) {
      piece.vy += 1250 * delta
      piece.vx *= 1 - 1.4 * delta
      piece.vy *= 1 - 0.7 * delta
      piece.x += piece.vx * delta
      piece.y += piece.vy * delta
      piece.turn += piece.spin * delta
      context!.save()
      context!.translate(piece.x, piece.y)
      context!.rotate(piece.turn)
      context!.scale(Math.cos(piece.turn * 1.7), 1)
      context!.fillStyle = piece.color
      context!.beginPath()
      context!.roundRect(-4.5, -7, 9, 14, 3)
      context!.fill()
      context!.restore()
    }
    requestAnimationFrame(draw)
  }

  requestAnimationFrame(draw)
}

export { burstConfetti }
