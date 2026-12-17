import { Link, Navigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { SignInForm } from '@/features/auth/components/SignInForm'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function SignInPage() {
  const { status } = useAuth()
  useDocumentTitle('Sign in')

  if (status === 'authenticated') return <Navigate to="/" replace />

  return (
    <AuthLayout
      title="Sign in"
      description="Use your work account to open the delivery console."
      footer={
        <>
          No account yet?{' '}
          <Link
            to="/sign-up"
            className="font-semibold text-accent underline-offset-2 hover:underline"
          >
            Create account
          </Link>
        </>
      }
    >
      <SignInForm />
    </AuthLayout>
  )
}
