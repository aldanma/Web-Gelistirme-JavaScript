import { useNavigate } from 'react-router-dom'
import { Bookmark } from 'lucide-react'
import { useApp } from '../context/AppContext'
import PostCard from '../components/PostCard'
import { Button, EmptyState, PageHeader } from '../components/ui'

export default function Saved() {
  const { posts } = useApp()
  const navigate = useNavigate()
  const saved = posts.filter((p) => p.saved)

  return (
    <div className="max-w-2xl">
      <PageHeader title="Kayıtlar" subtitle="Daha sonra dönmek için kaydettiğin paylaşımlar." />
      {saved.length ? (
        <div className="space-y-4">
          {saved.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Bookmark}
          title="Henüz kayıt yok"
          text="Beğendiğin paylaşımları yer imi simgesiyle kaydedebilirsin."
          action={<Button onClick={() => navigate('/')}>Keşfet'e git</Button>}
        />
      )}
    </div>
  )
}
