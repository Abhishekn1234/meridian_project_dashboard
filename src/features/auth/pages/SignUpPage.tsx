import { Link, Navigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { SignUpForm } from '@/features/auth/components/SignUpForm'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function SignUpPage() {
  const { status } = useAuth()
  useDocumentTitle('Create account')

  if (status === 'authenticated') return <Navigate to="/" replace />

  return (
    <AuthLayout
      title="Create account"
      description="Add your details to join the delivery workspace."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/sign-in"
            className="font-semibold text-accent underline-offset-2 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthLayout>
  )
}
