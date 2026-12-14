import { useNavigate } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Button, EmptyState } from '../components/ui'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <EmptyState
      icon={Compass}
      title="Sayfa bulunamadı"
      text="Aradığın sayfa taşınmış ya da hiç var olmamış olabilir."
      action={<Button onClick={() => navigate('/')}>Ana sayfaya dön</Button>}
    />
  )
}
