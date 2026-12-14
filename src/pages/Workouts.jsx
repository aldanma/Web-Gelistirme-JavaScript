import { useState } from 'react'
import { CalendarDays, CircleCheck, Dumbbell, Minus, Pencil, Plus, Trash2, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import {
  Button,
  Card,
  ConfirmModal,
  EmptyState,
  Field,
  IconButton,
  Input,
  Modal,
  PageHeader,
  Select,
} from '../components/ui'
import { cx, dateKey, uid, WEEK_DAYS } from '../utils/helpers'

const emptyExercise = () => ({ id: uid(), name: '', sets: 3, reps: 10 })

function ProgramEditor({ open, onClose, program }) {
  const { addProgram, updateProgram } = useApp()
  const [name, setName] = useState(program?.name ?? '')
  const [focus, setFocus] = useState(program?.focus ?? '')
  const [day, setDay] = useState(program?.day ?? '')
  const [exercises, setExercises] = useState(() =>
    program?.exercises?.length ? program.exercises.map((e) => ({ ...e })) : [emptyExercise()],
  )
  const [error, setError] = useState('')

  const setEx = (id, field, value) =>
    setExercises((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)))

  const submit = (e) => {
    e.preventDefault()
    const cleaned = exercises
      .filter((ex) => ex.name.trim())
      .map((ex) => ({
        ...ex,
        name: ex.name.trim(),
        sets: Math.max(1, Number(ex.sets) || 1),
        reps: Math.max(1, Number(ex.reps) || 1),
      }))
    if (!name.trim()) return setError('Program adı gerekli.')
    if (!cleaned.length) return setError('En az bir egzersiz ekle.')
    const data = { name: name.trim(), focus: focus.trim(), day, exercises: cleaned }
    program ? updateProgram(program.id, data) : addProgram(data)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={program ? 'Programı düzenle' : 'Yeni program oluştur'} wide>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Program adı">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="ör. Push Day" maxLength={40} />
          </Field>
          <Field label="Gün">
            <Select value={day} onChange={(e) => setDay(e.target.value)}>
              <option value="">Gün seçilmedi</option>
              {WEEK_DAYS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>
          <Field label="Hedef bölgeler" className="sm:col-span-2">
            <Input
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              placeholder="ör. Göğüs, Omuz, Triceps"
              maxLength={60}
            />
          </Field>
        </div>

        <div>
          <div className="mb-2 grid grid-cols-[1fr_64px_64px_32px] gap-2 px-1 text-xs font-bold text-zinc-300">
            <span>Egzersiz</span>
            <span className="text-center">Set</span>
            <span className="text-center">Tekrar</span>
            <span />
          </div>
          <div className="space-y-2">
            {exercises.map((ex) => (
              <div key={ex.id} className="grid grid-cols-[1fr_64px_64px_32px] items-center gap-2">
                <Input
                  value={ex.name}
                  onChange={(e) => setEx(ex.id, 'name', e.target.value)}
                  placeholder="ör. Bench Press"
                  aria-label="Egzersiz adı"
                />
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={ex.sets}
                  onChange={(e) => setEx(ex.id, 'sets', e.target.value)}
                  className="px-2 text-center"
                  aria-label="Set"
                />
                <Input
                  type="number"
                  min={1}
                  max={200}
                  value={ex.reps}
                  onChange={(e) => setEx(ex.id, 'reps', e.target.value)}
                  className="px-2 text-center"
                  aria-label="Tekrar"
                />
                <IconButton
                  label="Egzersizi kaldır"
                  disabled={exercises.length === 1}
                  onClick={() => setExercises((prev) => prev.filter((e) => e.id !== ex.id))}
                  className="hover:text-red-400 disabled:opacity-30"
                >
                  <X size={16} />
                </IconButton>
              </div>
            ))}
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => setExercises((p) => [...p, emptyExercise()])}
          >
            <Plus size={14} /> Egzersiz ekle
          </Button>
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="flex justify-end gap-2 border-t border-line pt-4">
          <Button variant="secondary" onClick={onClose}>
            Vazgeç
          </Button>
          <Button type="submit">{program ? 'Değişiklikleri kaydet' : 'Programı oluştur'}</Button>
        </div>
      </form>
    </Modal>
  )
}

function Stepper({ value, onChange, min = 1, max, label }) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-bg/60 p-0.5" aria-label={label}>
      <button
        aria-label={`${label} azalt`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="grid h-6 w-6 place-items-center rounded-full text-muted hover:bg-surface-3 hover:text-zinc-100 disabled:opacity-30"
      >
        <Minus size={12} />
      </button>
      <span className="w-7 text-center text-sm font-bold text-lime tabular-nums">{value}</span>
      <button
        aria-label={`${label} artır`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="grid h-6 w-6 place-items-center rounded-full text-muted hover:bg-surface-3 hover:text-zinc-100 disabled:opacity-30"
      >
        <Plus size={12} />
      </button>
    </div>
  )
}

function ProgramCard({ program, onEdit, onDelete }) {
  const { updateExercise, logWorkout, logs } = useApp()
  const doneToday = logs.some((l) => l.date === dateKey() && l.programId === program.id)
  const totalSets = program.exercises.reduce((s, e) => s + Number(e.sets), 0)

  return (
    <Card className="flex flex-col p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-extrabold">{program.name}</h3>
            {program.day && (
              <span className="rounded-full bg-lime/10 px-2 py-0.5 text-[11px] font-bold text-lime">{program.day}</span>
            )}
          </div>
          {program.focus && <p className="text-sm text-muted">{program.focus}</p>}
        </div>
        <div className="flex">
          <IconButton label="Düzenle" onClick={onEdit}>
            <Pencil size={15} />
          </IconButton>
          <IconButton label="Sil" onClick={onDelete} className="hover:text-red-400">
            <Trash2 size={15} />
          </IconButton>
        </div>
      </div>

      <ul className="mt-3 flex-1 space-y-2">
        {program.exercises.map((e) => (
          <li
            key={e.id}
            className="flex items-center justify-between gap-2 rounded-lg bg-surface-2 py-1.5 pr-1.5 pl-3 text-sm"
          >
            <span className="min-w-0 truncate">{e.name}</span>
            <div className="flex shrink-0 items-center gap-1">
              <Stepper
                label="Set"
                value={Number(e.sets)}
                max={20}
                onChange={(v) => updateExercise(program.id, e.id, { sets: v })}
              />
              <span className="text-xs text-faint">×</span>
              <Stepper
                label="Tekrar"
                value={Number(e.reps)}
                max={200}
                onChange={(v) => updateExercise(program.id, e.id, { reps: v })}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-muted">
          {program.exercises.length} egzersiz · {totalSets} set
        </span>
        <Button
          size="sm"
          variant={doneToday ? 'secondary' : 'primary'}
          onClick={() => logWorkout(program)}
          disabled={doneToday}
        >
          <CircleCheck size={14} /> {doneToday ? 'Bugün tamamlandı' : 'Tamamladım'}
        </Button>
      </div>
    </Card>
  )
}

export default function Workouts() {
  const { programs, deleteProgram } = useApp()
  const [editorOpen, setEditorOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const todayName = WEEK_DAYS[(new Date().getDay() + 6) % 7]

  const openNew = () => {
    setEditing(null)
    setEditorOpen(true)
  }

  return (
    <div>
      <PageHeader
        title="Antrenman"
        subtitle="Haftalık programını oluştur, set ve tekrarlarını takip et."
        action={
          <Button onClick={openNew}>
            <Plus size={16} /> Program oluştur
          </Button>
        }
      />

      {/* Haftalık plan */}
      <Card className="mb-5 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-extrabold">
          <CalendarDays size={16} className="text-lime" /> Haftalık plan
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {WEEK_DAYS.map((d) => {
            const dayPrograms = programs.filter((p) => p.day === d)
            const isToday = d === todayName
            return (
              <div
                key={d}
                className={cx(
                  'min-h-20 rounded-xl border p-2 text-center',
                  isToday ? 'border-lime/50 bg-lime/5' : 'border-line bg-surface-2',
                )}
              >
                <div className={cx('text-[11px] font-bold', isToday ? 'text-lime' : 'text-muted')}>
                  <span className="sm:hidden">{d.slice(0, 3)}</span>
                  <span className="hidden sm:inline">{d}</span>
                </div>
                <div className="mt-1.5 space-y-1">
                  {dayPrograms.length ? (
                    dayPrograms.map((p) => (
                      <div
                        key={p.id}
                        className="truncate rounded-md bg-lime/15 px-1 py-0.5 text-[10px] font-bold text-lime sm:text-xs"
                        title={p.name}
                      >
                        {p.name}
                      </div>
                    ))
                  ) : (
                    <div className="text-[10px] text-faint sm:text-xs">Dinlenme</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {programs.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {programs.map((p) => (
            <ProgramCard
              key={p.id}
              program={p}
              onEdit={() => {
                setEditing(p)
                setEditorOpen(true)
              }}
              onDelete={() => setDeleting(p)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Dumbbell}
          title="Henüz programın yok"
          text="İlk antrenman programını oluştur ya da Keşfet'teki programları kaydet."
          action={
            <Button onClick={openNew}>
              <Plus size={16} /> Program oluştur
            </Button>
          }
        />
      )}

      {editorOpen && <ProgramEditor open onClose={() => setEditorOpen(false)} program={editing} />}
      <ConfirmModal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleteProgram(deleting.id)}
        title="Programı sil"
        message={`“${deleting?.name}” programı silinecek. Bu işlem geri alınamaz.`}
      />
    </div>
  )
}
