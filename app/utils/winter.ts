/**
 * Winter runs Nov-Jan in the northern hemisphere and May-Jul in the southern
 * one, worked out from the timezone offsets, as the previous snow easter egg
 * did. `?winter` / `?winter=0` forces it either way for testing.
 */
export function isWinter(forced?: unknown, now = new Date()): boolean {
  if (forced !== undefined) {
    return forced !== '0' && forced !== 'false'
  }
  const year = now.getFullYear()
  const january = -new Date(year, 0, 1).getTimezoneOffset()
  const july = -new Date(year, 6, 1).getTimezoneOffset()
  if (january === july) {
    return false
  }
  const months = january - july > 0 ? [4, 5, 6] : [10, 11, 0]
  return months.includes(now.getMonth())
}
