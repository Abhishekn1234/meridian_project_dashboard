import type { Credentials, SignUpPayload } from '@/types/user'

export type FormErrors<T> = Partial<Record<keyof T, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_PASSWORD_LENGTH = 8

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return 'Enter your work email.'
  if (!EMAIL_PATTERN.test(value.trim())) return 'Enter a valid email address.'
  return undefined
}

export function validatePassword(value: string): string | undefined {
  if (!value) return 'Enter your password.'
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters.`
  }
  return undefined
}

export function validateSignIn(values: Credentials): FormErrors<Credentials> {
  return {
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  }
}

export function validateSignUp(values: SignUpPayload): FormErrors<SignUpPayload> {
  return {
    name: values.name.trim().length < 2 ? 'Enter your full name.' : undefined,
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  }
}

/** Strips undefined entries so a form is valid when the result is empty. */
export function compactErrors<T>(errors: FormErrors<T>): FormErrors<T> {
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => Boolean(message)),
  ) as FormErrors<T>
}

export function hasErrors<T>(errors: FormErrors<T>): boolean {
  return Object.keys(errors).length > 0
}
