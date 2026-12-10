import { useSyncExternalStore } from 'react'

/** A very small store: one value, optional localStorage, a hook to read it. */
export function createStore<T extends object>(initial: T, key?: string) {
  let state = initial
  if (key) {
    try {
      state = { ...initial, ...(JSON.parse(localStorage.getItem(key) ?? '{}') as Partial<T>) }
    } catch {
      // Unreadable or blocked storage: start fresh.
    }
  }
  const listeners = new Set<() => void>()
  const emit = () => listeners.forEach((l) => l())

  const subscribe = (l: () => void) => {
    listeners.add(l)
    return () => listeners.delete(l)
  }
  const get = () => state
  const set = (change: Partial<T> | ((s: T) => Partial<T>)) => {
    state = { ...state, ...(typeof change === 'function' ? change(state) : change) }
    if (key) {
      try {
        localStorage.setItem(key, JSON.stringify(state))
      } catch {
        // Storage full or blocked: carry on in memory.
      }
    }
    emit()
  }
  if (key) {
    // Keep two open tabs in step.
    addEventListener('storage', (e) => {
      if (e.key !== key || !e.newValue) return
      state = { ...initial, ...(JSON.parse(e.newValue) as Partial<T>) }
      emit()
    })
  }
  /** `pick` must return something stable: a field, not a new object. */
  const useStore = <U>(pick: (s: T) => U): U => useSyncExternalStore(subscribe, () => pick(state))
  return { get, set, useStore }
}
