import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Credentials, SignUpPayload, User } from '@/types/user'
import {
  authService,
  readSession,
  writeSession,
} from '@/features/auth/services/auth-service'
import { AuthContext, type AuthContextValue, type AuthStatus } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [status, setStatus] = useState<AuthStatus>('checking')

  useEffect(() => {
    const session = readSession()
    setUser(session)
    setStatus(session ? 'authenticated' : 'anonymous')
  }, [])

  const signIn = useCallback(async (credentials: Credentials) => {
    const nextUser = await authService.signIn(credentials)
    writeSession(nextUser)
    setUser(nextUser)
    setStatus('authenticated')
  }, [])

  const signUp = useCallback(async (payload: SignUpPayload) => {
    const nextUser = await authService.signUp(payload)
    writeSession(nextUser)
    setUser(nextUser)
    setStatus('authenticated')
  }, [])

  const signOut = useCallback(() => {
    writeSession(null)
    setUser(null)
    setStatus('anonymous')
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, signIn, signUp, signOut }),
    [user, status, signIn, signUp, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
