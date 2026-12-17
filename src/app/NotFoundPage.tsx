import { Compass } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button, EmptyState } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  const navigate = useNavigate()
  useDocumentTitle('Page not found')

  return (
    <div className="rounded-xs border border-hairline bg-white py-8">
      <EmptyState
        icon={<Compass size={16} />}
        title="Page not found"
        description="This route does not exist in the console."
        action={
          <Button size="sm" onClick={() => navigate('/')}>
            Open overview
          </Button>
        }
      />
    </div>
  )
}
