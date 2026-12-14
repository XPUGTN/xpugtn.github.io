/** The logo's colors as card accents, written in full so Tailwind finds the classes */
export const PEAK_ACCENTS = [
  'border-t-4 border-t-teal-400',
  'border-t-4 border-t-peak-orange',
  'border-t-4 border-t-peak-coral',
  'border-t-4 border-t-peak-red'
] as const

/** Neighbouring cards of a list take different colors */
export function peakAccent(index: number): string {
  return PEAK_ACCENTS[index % PEAK_ACCENTS.length]!
}
