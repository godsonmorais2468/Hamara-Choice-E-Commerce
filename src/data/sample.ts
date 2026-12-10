import type { User } from '../types/catalog.ts'

/** The one account the prototype accepts. Replaced by a real sign-in when the back end exists. */
export const DEMO_ACCOUNT: User & { password: string } = {
  name: 'Meera Iyer',
  email: 'meera.iyer@example.com',
  password: 'hamara123',
}
