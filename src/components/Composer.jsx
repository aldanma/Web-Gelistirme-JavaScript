import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Dumbbell, Route, Utensils } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Card, Input, Select, Textarea } from './ui'
import { cx } from '../utils/helpers'
import { dateKey, POST_TYPES, sumMacros } from '../utils/helpers'

const TYPES = [
  { key: 'workout', label: 'Antrenman', icon: Dumbbell },
  { key: 'nutrition', label: 'Beslenme', icon: Utensils },
  { key: 'experience', label: 'Deneyim', icon: Route },
]

export default function Composer() {
  const { addPost, programs, meals } = useApp()
  const [type, setType] = useState(null)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [programId, setProgramId] = useState('')

  const todayMeals = useMemo(() => meals.filter((m) => m.date === dateKey()), [meals])
  const todayTotals = useMemo(() => sumMacros(todayMeals), [todayMeals])
  const selectedProgram = programs.find((p) => p.id === programId)

  const reset = () => {
    setType(null)
    setTitle('')
    setBody('')
    setProgramId('')
  }

  const canSubmit =
    (type === 'experience' && title.trim() && body.trim()) ||
    (type === 'workout' && selectedProgram) ||
    (type === 'nutrition' && todayMeals.length > 0)

  const submit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    const base = { type, tag: POST_TYPES[type].tag, body: body.trim() }
    if (type === 'experience') addPost({ ...base, title: title.trim() })
    if (type === 'workout')
      addPost({
        ...base,
        title: title.trim() || `${selectedProgram.name}${selectedProgram.focus ? ` — ${selectedProgram.focus}` : ''}`,
        exercises: selectedProgram.exercises.map(({ id, name, sets, reps }) => ({ id, name, sets, reps })),
      })
    if (type === 'nutrition')
      addPost({
        ...base,
        title: title.trim() || 'Bugünkü beslenme günlüğüm',
        nutrition: { ...todayTotals, items: todayMeals.map((m) => m.name) },
      })
    reset()
  }

  return (
    <Card className="p-4">
      <form onSubmit={submit}>
        {type ? (
          <div className="animate-fade-in space-y-3">
            {type === 'workout' && (
              <>
                {programs.length === 0 ? (
                  <p className="text-sm text-muted">
                    Paylaşacak programın yok.{' '}
                    <Link to="/antrenman" className="font-bold text-lime">
                      Önce bir program oluştur
                    </Link>
                    .
                  </p>
                ) : (
                  <Select value={programId} onChange={(e) => setProgramId(e.target.value)} aria-label="Program seç">
                    <option value="">Paylaşmak istediğin programı seç…</option>
                    {programs.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} {p.focus && `— ${p.focus}`}
                      </option>
                    ))}
                  </Select>
                )}
                {selectedProgram && (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProgram.exercises.map((ex) => (
                      <span key={ex.id} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs">
                        {ex.name}{' '}
                        <b className="text-lime">
                          {ex.sets}×{ex.reps}
                        </b>
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}

            {type === 'nutrition' &&
              (todayMeals.length === 0 ? (
                <p className="text-sm text-muted">
                  Bugün henüz yiyecek eklemedin.{' '}
                  <Link to="/beslenme" className="font-bold text-lime">
                    Beslenme günlüğüne git
                  </Link>
                  .
                </p>
              ) : (
                <div className="rounded-xl bg-surface-2 px-3 py-2 text-sm">
                  Bugün: <b className="text-lime">{Math.round(todayTotals.calories)} kcal</b> ·{' '}
                  {Math.round(todayTotals.protein)} g protein · {todayMeals.length} yiyecek
                </div>
              ))}

            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={type === 'experience' ? 'Başlık (ör. 6 aylık gelişim sürecim)' : 'Başlık (isteğe bağlı)'}
              maxLength={90}
            />
            <Textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={type === 'experience' ? 'Deneyimini anlat…' : 'Bir not ekle (isteğe bağlı)'}
              maxLength={1200}
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setType('experience')}
            className="w-full pb-4 text-left text-sm text-muted"
          >
            Bugün gelişiminle ilgili ne paylaşmak istersin?
          </button>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <div className="flex gap-1">
            {TYPES.map(({ key, label, icon: Icon }) => (
              <button
                type="button"
                key={key}
                onClick={() => setType(key)}
                className={cx(
                  'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold text-lime transition',
                  type === key ? 'bg-lime/15' : 'hover:bg-lime/10',
                )}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>
          {type && (
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={reset}>
                Vazgeç
              </Button>
              <Button type="submit" size="sm" disabled={!canSubmit}>
                Paylaş
              </Button>
            </div>
          )}
        </div>
      </form>
    </Card>
  )
}
