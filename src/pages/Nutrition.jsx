import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Check, ChevronLeft, ChevronRight, Pencil, Plus, Share2, Trash2, Utensils, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Card, ConfirmModal, Field, IconButton, Input, PageHeader, Select } from '../components/ui'
import { FOOD_DB } from '../data/foods'
import {
  addDays,
  chartAnimation,
  dateKey,
  formatDay,
  MEAL_TYPES,
  num,
  POST_TYPES,
  round1,
  shortDay,
  sumMacros,
} from '../utils/helpers'

const COLORS = { protein: '#5b8def', carbs: '#f0a63a', fat: '#3fbf8f' }
const MACROS = [
  { key: 'protein', label: 'Protein', goal: 'proteinGoal' },
  { key: 'carbs', label: 'Karbonhidrat', goal: 'carbsGoal' },
  { key: 'fat', label: 'Yağ', goal: 'fatGoal' },
]
const emptyForm = { name: '', mealType: 'Kahvaltı', grams: '', calories: '', protein: '', carbs: '', fat: '' }

const tooltipStyle = {
  contentStyle: { background: '#22231f', border: '1px solid #33352f', borderRadius: 12, fontSize: 12 },
  labelStyle: { color: '#f2f3ee', fontWeight: 700 },
  itemStyle: { color: '#f2f3ee' },
  cursor: { fill: 'rgba(255,255,255,0.04)' },
}

// Miktara göre oranlı düzenleme
function MealRow({ meal }) {
  const { updateMeal, deleteMeal } = useApp()
  const [editing, setEditing] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [draft, setDraft] = useState(meal)
  const [scale, setScale] = useState(true)

  const startEdit = () => {
    setDraft({ ...meal })
    setEditing(true)
  }

  const changeGrams = (value) => {
    const g = num(value)
    if (scale && meal.grams > 0 && g > 0) {
      const r = g / meal.grams
      setDraft((d) => ({
        ...d,
        grams: value,
        calories: Math.round(meal.calories * r),
        protein: round1(meal.protein * r),
        carbs: round1(meal.carbs * r),
        fat: round1(meal.fat * r),
      }))
    } else setDraft((d) => ({ ...d, grams: value }))
  }

  const save = () => {
    if (!String(draft.name).trim()) return
    updateMeal(meal.id, {
      name: String(draft.name).trim(),
      mealType: draft.mealType,
      grams: num(draft.grams),
      calories: Math.round(num(draft.calories)),
      protein: round1(num(draft.protein)),
      carbs: round1(num(draft.carbs)),
      fat: round1(num(draft.fat)),
    })
    setEditing(false)
  }

  if (editing)
    return (
      <div className="animate-fade-in space-y-2 rounded-xl border border-lime/30 bg-surface-2 p-3">
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            aria-label="Yiyecek adı"
            className="col-span-2 py-2"
          />
          <Select
            value={draft.mealType}
            onChange={(e) => setDraft({ ...draft, mealType: e.target.value })}
            className="py-2"
            aria-label="Öğün"
          >
            {MEAL_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
          <div className="relative">
            <Input
              type="number"
              min={0}
              value={draft.grams}
              onChange={(e) => changeGrams(e.target.value)}
              aria-label="Miktar (g)"
              className="py-2 pr-8"
            />
            <span className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted">g</span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            ['calories', 'kcal'],
            ['protein', 'Prot.'],
            ['carbs', 'Karb.'],
            ['fat', 'Yağ'],
          ].map(([k, label]) => (
            <label key={k} className="text-[11px] font-bold text-muted">
              {label}
              <Input
                type="number"
                min={0}
                step="0.1"
                value={draft[k]}
                onChange={(e) => setDraft({ ...draft, [k]: e.target.value })}
                className="mt-1 px-2 py-1.5 text-center"
              />
            </label>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs text-muted">
            <input
              type="checkbox"
              checked={scale}
              onChange={(e) => setScale(e.target.checked)}
              className="accent-lime"
            />
            Miktar değişince değerleri oranla
          </label>
          <div className="flex gap-1">
            <IconButton label="Vazgeç" onClick={() => setEditing(false)}>
              <X size={16} />
            </IconButton>
            <IconButton label="Kaydet" onClick={save} className="bg-lime/15 text-lime hover:bg-lime/25 hover:text-lime">
              <Check size={16} />
            </IconButton>
          </div>
        </div>
      </div>
    )

  return (
    <div className="group flex items-center justify-between gap-2 rounded-xl px-1 py-1.5">
      <div className="min-w-0">
        <div className="truncate text-sm font-extrabold">{meal.name}</div>
        <div className="text-xs text-muted">
          {meal.calories} kcal · {meal.protein} g protein
          {meal.grams ? ` · ${meal.grams} g` : ''}
        </div>
      </div>
      <div className="flex shrink-0">
        <IconButton label="Düzenle" onClick={startEdit}>
          <Pencil size={15} />
        </IconButton>
        <IconButton label="Sil" onClick={() => setConfirm(true)} className="text-red-400 hover:text-red-400">
          <Trash2 size={15} />
        </IconButton>
      </div>
      <ConfirmModal
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => deleteMeal(meal.id)}
        title="Yiyeceği sil"
        message={`“${meal.name}” günlükten silinecek.`}
      />
    </div>
  )
}

function AddMealForm({ date }) {
  const { addMeal } = useApp()
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  // Listeden seçilince hesapla
  const fillFromDb = (name, gramsValue) => {
    const food = FOOD_DB.find((f) => f.name.toLocaleLowerCase('tr-TR') === name.trim().toLocaleLowerCase('tr-TR'))
    if (!food) return
    const g = num(gramsValue) || 100
    const r = g / 100
    setForm((f) => ({
      ...f,
      name: food.name,
      grams: String(g),
      calories: String(Math.round(food.calories * r)),
      protein: String(round1(food.protein * r)),
      carbs: String(round1(food.carbs * r)),
      fat: String(round1(food.fat * r)),
    }))
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Yiyecek adı gerekli.')
    if (num(form.calories) <= 0) return setError('Kalori değeri 0’dan büyük olmalı.')
    addMeal({
      date,
      mealType: form.mealType,
      name: form.name.trim(),
      grams: num(form.grams),
      calories: Math.round(num(form.calories)),
      protein: round1(num(form.protein)),
      carbs: round1(num(form.carbs)),
      fat: round1(num(form.fat)),
    })
    setForm((f) => ({ ...emptyForm, mealType: f.mealType }))
    setError('')
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <h3 className="font-extrabold">Yeni yiyecek ekle</h3>
      <Input
        list="food-db"
        value={form.name}
        onChange={(e) => {
          set('name', e.target.value)
          fillFromDb(e.target.value, form.grams)
        }}
        placeholder="Yiyecek adı"
        aria-label="Yiyecek adı"
      />
      <datalist id="food-db">
        {FOOD_DB.map((f) => (
          <option key={f.name} value={f.name} />
        ))}
      </datalist>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Öğün">
          <Select value={form.mealType} onChange={(e) => set('mealType', e.target.value)}>
            {MEAL_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
        <Field label="Miktar (g)">
          <Input
            type="number"
            min={0}
            value={form.grams}
            onChange={(e) => {
              set('grams', e.target.value)
              fillFromDb(form.name, e.target.value)
            }}
            placeholder="0"
          />
        </Field>
        <Field label="Kalori (kcal)">
          <Input
            type="number"
            min={0}
            value={form.calories}
            onChange={(e) => set('calories', e.target.value)}
            placeholder="0"
          />
        </Field>
        <Field label="Protein (g)">
          <Input
            type="number"
            min={0}
            step="0.1"
            value={form.protein}
            onChange={(e) => set('protein', e.target.value)}
            placeholder="0"
          />
        </Field>
        <Field label="Karbonhidrat (g)">
          <Input
            type="number"
            min={0}
            step="0.1"
            value={form.carbs}
            onChange={(e) => set('carbs', e.target.value)}
            placeholder="0"
          />
        </Field>
        <Field label="Yağ (g)">
          <Input
            type="number"
            min={0}
            step="0.1"
            value={form.fat}
            onChange={(e) => set('fat', e.target.value)}
            placeholder="0"
          />
        </Field>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Button type="submit" variant="secondary" className="w-full">
        <Plus size={15} /> Yiyecek ekle
      </Button>
      <p className="text-xs text-muted">
        İpucu: Listeden bir yiyecek seçip miktarı girersen değerler otomatik hesaplanır. Besin değerleri örnek
        amaçlıdır; veriler tarayıcında (LocalStorage) saklanır.
      </p>
    </form>
  )
}

export default function Nutrition() {
  const { meals, profile, addPost } = useApp()
  const [date, setDate] = useState(dateKey())
  const today = dateKey()

  const dayMeals = useMemo(() => meals.filter((m) => m.date === date), [meals, date])
  const totals = useMemo(() => sumMacros(dayMeals), [dayMeals])

  const weekData = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const key = addDays(date, i - 6)
        const t = sumMacros(meals.filter((m) => m.date === key))
        return { key, label: shortDay(key), kalori: Math.round(t.calories), active: key === date }
      }),
    [meals, date],
  )

  const macroPie = MACROS.map((m) => ({
    name: m.label,
    key: m.key,
    value: Math.round(totals[m.key] * (m.key === 'fat' ? 9 : 4)),
  })).filter((d) => d.value > 0)
  const calPct = Math.min(100, (totals.calories / (profile.calorieGoal || 1)) * 100)

  const shareDay = () =>
    addPost({
      type: 'nutrition',
      tag: POST_TYPES.nutrition.tag,
      title:
        date === today
          ? 'Bugünkü beslenme günlüğüm'
          : `${formatDay(date, { day: 'numeric', month: 'long' })} beslenme günlüğüm`,
      body: '',
      nutrition: { ...totals, items: dayMeals.map((m) => m.name) },
    })

  return (
    <div>
      <PageHeader
        title="Beslenme"
        subtitle="Günlük öğünlerini kaydet, makrolarını takip et."
        action={
          <div className="flex items-center gap-1 rounded-full border border-line bg-surface p-1">
            <IconButton label="Önceki gün" onClick={() => setDate((d) => addDays(d, -1))}>
              <ChevronLeft size={17} />
            </IconButton>
            <span className="min-w-36 text-center text-sm font-bold">{date === today ? 'Bugün' : formatDay(date)}</span>
            <IconButton
              label="Sonraki gün"
              onClick={() => setDate((d) => addDays(d, 1))}
              disabled={date >= today}
              className="disabled:opacity-30"
            >
              <ChevronRight size={17} />
            </IconButton>
          </div>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
        {/* Günlük */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold">Günlük beslenme günlüğü</h2>
            <Utensils size={17} className="text-zinc-300" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-zinc-300">Toplam kalori</div>
              <div className="mt-1 text-2xl font-extrabold">{Math.round(totals.calories)} kcal</div>
              <div className="mt-1 text-xs text-muted">Hedef: {profile.calorieGoal} kcal</div>
            </div>
            <div>
              <div className="text-sm text-zinc-300">Kaydedilen yiyecek</div>
              <div className="mt-1 text-2xl font-extrabold">{dayMeals.length}</div>
            </div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-3">
            <div className="h-full rounded-full bg-lime transition-all" style={{ width: `${calPct}%` }} />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {MACROS.map((m) => {
              const goal = profile[m.goal] || 1
              const pct = Math.min(100, (totals[m.key] / goal) * 100)
              return (
                <div key={m.key}>
                  <div className="text-sm text-zinc-300">{m.label}</div>
                  <div className="mt-1 text-lg font-extrabold">{Math.round(totals[m.key])} g</div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-3">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: COLORS[m.key] }}
                    />
                  </div>
                  <div className="mt-1 text-[11px] text-faint">/ {goal} g</div>
                </div>
              )
            })}
          </div>

          <div className="my-5 border-t border-line" />

          {dayMeals.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted">Bu gün için henüz yiyecek eklenmedi.</p>
          ) : (
            <div className="space-y-3">
              {MEAL_TYPES.map((type) => {
                const items = dayMeals.filter((m) => m.mealType === type)
                if (!items.length) return null
                const kcal = items.reduce((s, m) => s + m.calories, 0)
                return (
                  <div key={type}>
                    <div className="mb-1 flex justify-between text-xs font-bold text-lime">
                      <span>{type}</span>
                      <span className="text-muted">{kcal} kcal</span>
                    </div>
                    {items.map((m) => (
                      <MealRow key={m.id} meal={m} />
                    ))}
                  </div>
                )
              })}
            </div>
          )}

          <div className="my-5 border-t border-line" />
          <AddMealForm date={date} />
        </Card>

        {/* Grafikler */}
        <div className="space-y-5">
          <Card className="p-5">
            <h2 className="font-extrabold">Makro dağılımı</h2>
            <p className="text-xs text-muted">Kalorinin makrolara göre dağılımı</p>
            {macroPie.length ? (
              <div className="flex items-center gap-4">
                <div className="h-44 w-44 shrink-0">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={macroPie}
                        isAnimationActive={chartAnimation}
                        dataKey="value"
                        innerRadius={48}
                        outerRadius={72}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {macroPie.map((d) => (
                          <Cell key={d.key} fill={COLORS[d.key]} />
                        ))}
                      </Pie>
                      <Tooltip {...tooltipStyle} formatter={(v) => [`${v} kcal`]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <ul className="space-y-2 text-sm">
                  {macroPie.map((d) => {
                    const total = macroPie.reduce((s, x) => s + x.value, 0)
                    return (
                      <li key={d.key} className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[d.key] }} />
                        <span className="text-zinc-300">{d.name}</span>
                        <b>%{Math.round((d.value / total) * 100)}</b>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-muted">Grafik için yiyecek ekle.</p>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="font-extrabold">Son 7 gün</h2>
            <p className="text-xs text-muted">Günlük kalori · kesikli çizgi hedefin</p>
            <div className="mt-3 h-56">
              <ResponsiveContainer>
                <BarChart data={weekData} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#2a2b27" />
                  <XAxis dataKey="label" tick={{ fill: '#a3a59c', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#a3a59c', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip {...tooltipStyle} formatter={(v) => [`${v} kcal`, 'Kalori']} />
                  <ReferenceLine y={profile.calorieGoal} stroke="#c5f82a" strokeDasharray="4 4" strokeOpacity={0.6} />
                  <Bar dataKey="kalori" radius={[6, 6, 0, 0]} maxBarSize={32} isAnimationActive={chartAnimation}>
                    {weekData.map((d) => (
                      <Cell
                        key={d.key}
                        fill={d.active ? '#c5f82a' : '#4a4d42'}
                        cursor="pointer"
                        onClick={() => setDate(d.key)}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="flex items-center justify-between gap-3 p-5">
            <div>
              <h2 className="font-extrabold">Günlüğünü paylaş</h2>
              <p className="text-xs text-muted">Bu günün özetini Keşfet akışında paylaş.</p>
            </div>
            <Button size="sm" onClick={shareDay} disabled={!dayMeals.length}>
              <Share2 size={14} /> Paylaş
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
