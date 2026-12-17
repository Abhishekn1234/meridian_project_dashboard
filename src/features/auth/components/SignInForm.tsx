import { Eye, EyeOff } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, Field, IconButton, Input } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import {
  compactErrors,
  hasErrors,
  validateSignIn,
  type FormErrors,
} from '@/features/auth/validation'
import type { Credentials } from '@/types/user'

export function SignInForm() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState<Credentials>({ email: '', password: '' })
  const [errors, setErrors] = useState<FormErrors<Credentials>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/'

  const update = (patch: Partial<Credentials>) => {
    setValues((current) => ({ ...current, ...patch }))
    setErrors((current) => ({ ...current, ...patch }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = compactErrors(validateSignIn(values))
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setSubmitting(true)
    setFormError(null)
    try {
      await signIn(values)
      navigate(redirectTo, { replace: true })
    } catch {
      setFormError('Sign-in failed. Check your email and password and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
      {formError ? (
        <p
          role="alert"
          className="border border-blocked/30 bg-blocked-tint px-2.5 py-2 text-[12.5px] text-blocked"
        >
          {formError}
        </p>
      ) : null}

      <Field id="signin-email" label="Work email" error={errors.email} required>
        <Input
          id="signin-email"
          type="email"
          autoComplete="username"
          placeholder="you@company.com"
          value={values.email}
          invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'signin-email-error' : undefined}
          onChange={(event) => update({ email: event.target.value })}
        />
      </Field>

      <Field
        id="signin-password"
        label="Password"
        error={errors.password}
        hint="Use any password of 8 or more characters in this demo workspace."
        required
      >
        <Input
          id="signin-password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="••••••••"
          value={values.password}
          invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'signin-password-error' : 'signin-password-hint'}
          onChange={(event) => update({ password: event.target.value })}
          trailing={
            <IconButton
              label={showPassword ? 'Hide password' : 'Show password'}
              size="sm"
              icon={showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              onClick={() => setShowPassword((value) => !value)}
            />
          }
        />
      </Field>

      <Button type="submit" fullWidth loading={submitting} className="mt-1">
        {submitting ? 'Signing in' : 'Sign in'}
      </Button>
    </form>
  )
}
