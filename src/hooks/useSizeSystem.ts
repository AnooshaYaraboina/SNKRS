import { preferences } from '../store/preferences.ts'
import type { Gender, SizeSystem } from '../types/index.ts'
import { defaultSystem } from '../utils/sizing.ts'

/** The shopper's chosen size system, falling back to the product's own. */
export function useSizeSystem(gender: Gender) {
  const system = preferences.use().system ?? defaultSystem(gender)
  const setSystem = (next: SizeSystem) => preferences.set((p) => ({ ...p, system: next }))
  return [system, setSystem] as const
}
