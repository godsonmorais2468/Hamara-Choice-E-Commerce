import { DEMO_ACCOUNT } from '../data/sample.ts'
import type { User } from '../types/catalog.ts'
import { createStore } from './createStore.ts'

/** Who is signed in. Kept in localStorage so a refresh does not sign anyone out. */
export const session = createStore<{ user: User | null }>({ user: null }, 'hamara-choice-session')

/** Prototype sign-in: one demo account. A real one would ask the Django API. */
export function signIn(email: string, password: string): User | null {
  const ok = email.trim().toLowerCase() === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password
  if (!ok) return null
  const user = { name: DEMO_ACCOUNT.name, email: DEMO_ACCOUNT.email }
  session.set({ user })
  return user
}

export const signOut = () => session.set({ user: null })
