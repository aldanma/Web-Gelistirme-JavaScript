import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Composer from '../components/Composer'
import PostCard from '../components/PostCard'
import { EmptyState, PageHeader } from '../components/ui'
import { cx } from '../utils/helpers'

const FILTERS = [
  { key: 'all', label: 'Tümü' },
  { key: 'experience', label: 'Deneyim' },
  { key: 'workout', label: 'Antrenman' },
  { key: 'nutrition', label: 'Beslenme' },
  { key: 'mine', label: 'Benim' },
]

export default function Explore() {
  const { posts } = useApp()
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim().toLocaleLowerCase('tr-TR')
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () =>
      posts
        .filter((p) => (filter === 'all' ? true : filter === 'mine' ? p.isMine : p.type === filter))
        .filter((p) =>
          q
            ? [p.title, p.body, p.tag, p.author.name, ...(p.exercises ?? []).map((e) => e.name)]
                .join(' ')
                .toLocaleLowerCase('tr-TR')
                .includes(q)
            : true,
        )
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [posts, filter, q],
  )

  return (
    <div className="max-w-2xl">
      <PageHeader title="Keşfet" subtitle="Her gelişimin bir hikâyesi var." />
      <Composer />

      <div className="mt-5 mb-4 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cx(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition',
              filter === f.key ? 'border-lime bg-lime text-bg' : 'border-line text-zinc-300 hover:border-faint',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {q && (
        <p className="mb-3 text-sm text-muted">
          “{params.get('q')}” için {visible.length} sonuç
        </p>
      )}

      <div className="space-y-4">
        {visible.length ? (
          visible.map((p) => <PostCard key={p.id} post={p} />)
        ) : (
          <EmptyState
            icon={SearchX}
            title="Paylaşım bulunamadı"
            text="Farklı bir filtre dene ya da ilk paylaşımı sen yap."
          />
        )}
      </div>
    </div>
  )
}
