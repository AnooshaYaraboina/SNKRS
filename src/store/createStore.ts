import { useSyncExternalStore } from 'react'

export interface Store<T> {
  get: () => T
  set: (update: (state: T) => T) => void
  use: () => T
}

/** A small external store, optionally persisted to localStorage and synced across tabs. */
export function createStore<T>(initial: T, persist?: { key: string; valid: (value: unknown) => value is T }): Store<T> {
  const listeners = new Set<() => void>()
  const read = (raw: string | null): T => {
    try {
      const value: unknown = raw === null ? null : JSON.parse(raw)
      return persist?.valid(value) ? value : initial
    } catch {
      return initial
    }
  }
  const storage = persist && typeof localStorage !== 'undefined' ? localStorage : undefined
  let state = persist && storage ? read(storage.getItem(persist.key)) : initial

  if (persist && storage) {
    window.addEventListener('storage', (event) => {
      if (event.key !== persist.key) return
      state = read(event.newValue)
      listeners.forEach((notify) => notify())
    })
  }

  const get = () => state
  const subscribe = (notify: () => void) => {
    listeners.add(notify)
    return () => void listeners.delete(notify)
  }
  return {
    get,
    set(update) {
      state = update(state)
      if (persist && storage) {
        try {
          storage.setItem(persist.key, JSON.stringify(state))
        } catch {
          // Storage can be full or blocked; the session still works in memory.
        }
      }
      listeners.forEach((notify) => notify())
    },
    use: () => useSyncExternalStore(subscribe, get, () => initial),
  }
}
