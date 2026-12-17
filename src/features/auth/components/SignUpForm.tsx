import { Eye, EyeOff } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Field, IconButton, Input } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import {
  compactErrors,
  hasErrors,
  validateSignUp,
  type FormErrors,
} from '@/features/auth/validation'
import type { SignUpPayload } from '@/types/user'

const EMPTY: SignUpPayload = { name: '', email: '', password: '' }

export function SignUpForm() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState<SignUpPayload>(EMPTY)
  const [errors, setErrors] = useState<FormErrors<SignUpPayload>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const update = (patch: Partial<SignUpPayload>) => {
    setValues((current) => ({ ...current, ...patch }))
    setErrors((current) => ({ ...current, ...patch }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = compactErrors(validateSignUp(values))
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setSubmitting(true)
    setFormError(null)
    try {
      await signUp(values)
      navigate('/', { replace: true })
    } catch {
      setFormError('Account creation failed. Try again.')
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

      <Field id="signup-name" label="Full name" error={errors.name} required>
        <Input
          id="signup-name"
          autoComplete="name"
          placeholder="Ana Ferreira"
          value={values.name}
          invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'signup-name-error' : undefined}
          onChange={(event) => update({ name: event.target.value })}
        />
      </Field>

      <Field
        id="signup-email"
        label="Work email"
        error={errors.email}
        hint="Use the address your workspace administrator invited."
        required
      >
        <Input
          id="signup-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={values.email}
          invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'signup-email-error' : 'signup-email-hint'}
          onChange={(event) => update({ email: event.target.value })}
        />
      </Field>

      <Field
        id="signup-password"
        label="Password"
        error={errors.password}
        hint="At least 8 characters."
        required
      >
        <Input
          id="signup-password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="••••••••"
          value={values.password}
          invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'signup-password-error' : 'signup-password-hint'}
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
        {submitting ? 'Creating account' : 'Create account'}
      </Button>
    </form>
  )
}
