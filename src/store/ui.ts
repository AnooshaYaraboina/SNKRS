import type { CartLine, Product } from '../types/index.ts'
import { createStore } from './createStore.ts'

interface UiState {
  panel: 'bag' | 'search' | 'menu' | null
  quickView: Product | null
  /** Line id most recently added, used by the bag confirmation. */
  justAdded: string | null
  toast: { id: number; text: string; undo?: CartLine } | null
}

export const ui = createStore<UiState>({ panel: null, quickView: null, justAdded: null, toast: null })

export const openPanel = (panel: UiState['panel']) => ui.set((s) => ({ ...s, panel, quickView: null, justAdded: null }))
export const closePanel = () => ui.set((s) => ({ ...s, panel: null, justAdded: null }))
export const showAdded = (id: string) => ui.set((s) => ({ ...s, panel: 'bag', quickView: null, justAdded: id }))
export const openQuickView = (quickView: Product) => ui.set((s) => ({ ...s, panel: null, quickView }))
export const closeQuickView = () => ui.set((s) => ({ ...s, quickView: null }))
export const showToast = (text: string, undo?: CartLine) => ui.set((s) => ({ ...s, toast: { id: Date.now(), text, undo } }))
export const hideToast = () => ui.set((s) => ({ ...s, toast: null }))
