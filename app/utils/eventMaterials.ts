export type EventMaterialKind = 'slides' | 'recording' | 'photos'

export interface EventMaterial {
  kind: EventMaterialKind
  url: string
}

// Nuxt Content stores missing optional fields as null
interface EventRecap {
  slides?: string | null
  recording?: string | null
  photos?: string | null
}

const MATERIAL_ORDER: EventMaterialKind[] = ['slides', 'recording', 'photos']

/** The post-event materials that exist, in display order */
export function eventMaterials(recap: EventRecap | null | undefined): EventMaterial[] {
  if (!recap) return []
  const materials: EventMaterial[] = []
  for (const kind of MATERIAL_ORDER) {
    const url = recap[kind]
    if (url) materials.push({ kind, url })
  }
  return materials
}
