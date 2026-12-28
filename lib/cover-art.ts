import { coverHeight, coverWidth } from "@/lib/cover"

type Color = [first: number, second: number, third: number]
type Random = () => number
type Noise = (x: number, y: number) => number

const coverSalt = "177f"
const grain = 0.045

const palettes = [
  { hue: 260, depth: 0.57, accent: 312 },
  { hue: 45, depth: 0.7, accent: 8 },
  { hue: 232, depth: 0.65, accent: 185 },
  { hue: 4, depth: 0.64, accent: 48 },
  { hue: 156, depth: 0.7, accent: 198 },
  { hue: 82, depth: 0.82, accent: 50 },
  { hue: 274, depth: 0.54, accent: 226 },
].map(({ hue, depth, accent }) => [
  toOklab(0.92, 0.95, hue),
  toOklab((0.92 + depth) / 2, 1, hue),
  toOklab(depth, 0.97, hue),
  toOklab(0.84, 0.95, accent),
])

function clamp(value: number) {
  return Math.min(1, Math.max(0, value))
}

function smooth(from: number, to: number, value: number) {
  const amount = clamp((value - from) / (to - from))
  return amount * amount * (3 - 2 * amount)
}

function mix(from: Color, to: Color, amount: number): Color {
  return [
    from[0] + (to[0] - from[0]) * amount,
    from[1] + (to[1] - from[1]) * amount,
    from[2] + (to[2] - from[2]) * amount,
  ]
}

function toLinear([lightness, a, b]: Color) {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}

function toOklab(lightness: number, vividness: number, hue: number): Color {
  const angle = (hue * Math.PI) / 180
  const at = (chroma: number): Color => [
    lightness,
    chroma * Math.cos(angle),
    chroma * Math.sin(angle),
  ]
  let ceiling = 0
  while (toLinear(at(ceiling)).every((value) => value >= 0 && value <= 1)) {
    ceiling += 0.001
  }
  return at(Math.min(ceiling * vividness, 1 - lightness))
}

function toDisplay(color: Color) {
  return toLinear(color).map((value) => {
    const light = clamp(value)
    return light <= 0.0031308
      ? light * 12.92
      : 1.055 * light ** (1 / 2.4) - 0.055
  })
}

function createRandom(seed: string): Random {
  let state = 2166136261
  for (const char of seed) {
    state = Math.imul(state ^ (char.codePointAt(0) ?? 0), 16777619)
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function createNoise(random: Random): Noise {
  const order = Array.from({ length: 256 }, (_, index) => index)
  for (let index = 255; index > 0; index--) {
    const other = Math.floor(random() * (index + 1))
    ;[order[index], order[other]] = [order[other], order[index]]
  }
  const angles = order.map((_, index) => (index / 256) * Math.PI * 2)
  const cos = angles.map(Math.cos)
  const sin = angles.map(Math.sin)
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)

  return (x, y) => {
    const column = Math.floor(x)
    const row = Math.floor(y)
    const left = x - column
    const top = y - row
    const corner = (right: number, down: number) => {
      const hash = order[(order[(column + right) & 255] + row + down) & 255]
      return cos[hash] * (left - right) + sin[hash] * (top - down)
    }
    const across = fade(left)
    const upper = corner(0, 0) + (corner(1, 0) - corner(0, 0)) * across
    const lower = corner(0, 1) + (corner(1, 1) - corner(0, 1)) * across
    return (upper + (lower - upper) * fade(top)) * 1.5
  }
}

function createHaze(random: Random, palette: Color[]) {
  const noise = createNoise(random)
  const [warpX, warpY, bodyX, bodyY, accentX, accentY] = Array.from(
    { length: 6 },
    () => random() * 60
  )
  const angle = random() * Math.PI * 2
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const [light, main, deep, accent] = palette

  return (x: number, y: number) => {
    const u = x + noise(x * 0.7 + warpX, y * 0.7 + warpY) * 0.7
    const v = y + noise(x * 0.7 + warpY + 9, y * 0.7 + warpX) * 0.7
    const sweep = ((u - 0.8) * cos + (v - 0.5) * sin) * 0.75 + 0.5
    const body = noise(u * 0.8 + bodyX, v * 0.8 + bodyY)
    const glow = noise(u * 0.9 + accentX, v * 0.9 + accentY)

    let color = mix(light, main, smooth(-0.3, 0.95, sweep + body * 0.4))
    color = mix(color, deep, smooth(-0.2, 0.95, body * 0.9 + sweep * 0.6 - 0.1))
    color = mix(color, accent, smooth(-0.15, 0.9, glow) * 0.9)
    return mix(color, light, smooth(-0.1, 0.9, -body) * 0.6)
  }
}

function getCoverPalette(path: string) {
  return Math.floor(createRandom(`${coverSalt}${path}`)() * palettes.length)
}

function renderCover(path: string, width = coverWidth) {
  const height = Math.round((width / coverWidth) * coverHeight)
  const random = createRandom(path)
  const haze = createHaze(random, palettes[getCoverPalette(path)])
  const pixels = new Uint8Array(width * height * 3)

  for (let index = 0; index < width * height; index++) {
    const color = toDisplay(
      haze((index % width) / height, Math.floor(index / width) / height)
    )
    const speck = (random() - 0.5) * grain
    for (let channel = 0; channel < 3; channel++) {
      pixels[index * 3 + channel] = Math.round(
        clamp(color[channel] + speck) * 255
      )
    }
  }

  return { pixels, width, height }
}

export { getCoverPalette, renderCover }
