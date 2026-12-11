export type ColorChannels = readonly [number, number, number]

const HEX_PATTERN = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i
const FUNCTION_PATTERN = /^rgba?\(\s*([^)]+)\)$/i

function fromChannel(value: string): number | undefined {
  const channel = value.endsWith('%')
    ? Number.parseFloat(value) / 100 * 255
    : Number.parseFloat(value)
  return Number.isFinite(channel) ? Math.min(255, Math.max(0, channel)) / 255 : undefined
}

/** Parses `#rgb`, `#rrggbb[aa]`, `rgb()` and `rgba()` into 0..1 channels, `undefined` otherwise. */
export function parseCssColor(value: string): ColorChannels | undefined {
  const text = value.trim()
  const hex = HEX_PATTERN.exec(text)?.[1]
  if (hex) {
    const full = hex.length <= 4
      ? [...hex].map(digit => digit + digit).join('')
      : hex
    const channelAt = (start: number) => Number.parseInt(full.slice(start, start + 2), 16) / 255
    return [channelAt(0), channelAt(2), channelAt(4)]
  }
  const body = FUNCTION_PATTERN.exec(text)?.[1]
  if (body) {
    // Both `r, g, b, a` and `r g b / a`
    const parts = body.split(/[\s,/]+/).filter(Boolean).slice(0, 3).map(fromChannel)
    const [red, green, blue] = parts
    if (parts.length === 3 && red !== undefined && green !== undefined && blue !== undefined) {
      return [red, green, blue]
    }
  }
  return undefined
}
