import { delay } from '@/lib/delay'
import { createId } from '@/lib/id'
import type { Credentials, SignUpPayload, User } from '@/types/user'

const SESSION_KEY = 'meridian.session'
const DEFAULT_ROLE = 'Delivery lead'

/** Reads the persisted session so a page reload keeps the user signed in. */
export function readSession(): User | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as Partial<User>
    if (!parsed.email || !parsed.name) return null

    return {
      id: parsed.id ?? createId('usr'),
      name: parsed.name,
      email: parsed.email,
      role: parsed.role ?? DEFAULT_ROLE,
    }
  } catch {
    return null
  }
}

export function writeSession(user: User | null): void {
  try {
    if (!user) {
      window.localStorage.removeItem(SESSION_KEY)
      return
    }
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } catch {
    // Storage can be unavailable in private windows; the in-memory session still works.
  }
}

function nameFromEmail(email: string): string {
  const [localPart = 'user'] = email.split('@')
  return localPart
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

/** Mocked identity service — replace the bodies with real API calls. */
export const authService = {
  async signIn({ email }: Credentials): Promise<User> {
    await delay(500)
    return {
      id: createId('usr'),
      name: nameFromEmail(email),
      email,
      role: DEFAULT_ROLE,
    }
  },

  async signUp({ name, email }: SignUpPayload): Promise<User> {
    await delay(650)
    return {
      id: createId('usr'),
      name: name.trim(),
      email,
      role: DEFAULT_ROLE,
    }
  },
}
