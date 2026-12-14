import { useState } from 'react'
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Dumbbell, Flame, Scale, Target, Trash2, TrendingDown, TrendingUp } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Card, Field, IconButton, Input, PageHeader, StatTile } from '../components/ui'
import { addDays, chartAnimation, dateKey, formatDay, num, round1, shortDay, sumMacros } from '../utils/helpers'

export default function Journey() {
  const { weights, addWeight, deleteWeight, logs, meals, profile, posts } = useApp()
  const [date, setDate] = useState(dateKey())
  const [weight, setWeight] = useState('')
  const today = dateKey()

  const sorted = [...weights].sort((a, b) => a.date.localeCompare(b.date))
  const current = sorted.at(-1)?.weight
  const first = sorted[0]?.weight
  const change = current && first ? round1(current - first) : 0
  const toTarget = current ? round1(current - profile.targetWeight) : null
  const bmi = current && profile.height ? round1(current / (profile.height / 100) ** 2) : null

  const weekStart = addDays(today, -6)
  const weekLogs = logs.filter((l) => l.date >= weekStart)
  const kcalDays = Array.from({ length: 7 }, (_, i) => addDays(today, -i))
    .map((d) => sumMacros(meals.filter((m) => m.date === d)).calories)
    .filter((c) => c > 0)
  const avgKcal = kcalDays.length ? Math.round(kcalDays.reduce((a, b) => a + b, 0) / kcalDays.length) : 0

  const chartData = sorted.map((w) => ({ label: shortDay(w.date), kilo: w.weight }))
  const minW = Math.min(...sorted.map((w) => w.weight), profile.targetWeight)
  const maxW = Math.max(...sorted.map((w) => w.weight), profile.targetWeight)

  const submit = (e) => {
    e.preventDefault()
    const w = num(weight)
    if (w < 20 || w > 400) return
    addWeight(date, round1(w))
    setWeight('')
  }

  const myPosts = posts.filter((p) => p.isMine).length

  return (
    <div>
      <PageHeader title="Yolculuğum" subtitle={`Merhaba ${profile.name}, gelişimini buradan takip edebilirsin.`} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile
          label="Güncel kilo"
          value={current ?? '—'}
          unit="kg"
          icon={Scale}
          hint={bmi ? `VKİ: ${bmi}` : undefined}
        />
        <StatTile
          label="Toplam değişim"
          value={`${change > 0 ? '+' : ''}${change}`}
          unit="kg"
          icon={change <= 0 ? TrendingDown : TrendingUp}
          hint={
            toTarget !== null
              ? Math.abs(toTarget) < 0.1
                ? 'Hedefe ulaştın 🎉'
                : `Hedefe ${round1(Math.abs(toTarget))} kg kaldı`
              : undefined
          }
        />
        <StatTile label="Bu hafta antrenman" value={weekLogs.length} unit="gün" icon={Dumbbell} hint="Son 7 gün" />
        <StatTile
          label="Ort. günlük kalori"
          value={avgKcal}
          unit="kcal"
          icon={Flame}
          hint={`Hedef: ${profile.calorieGoal} kcal`}
        />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold">Kilo gelişimi</h2>
              <p className="text-xs text-muted">Kesikli çizgi hedef kilon ({profile.targetWeight} kg)</p>
            </div>
            <Target size={17} className="text-lime" />
          </div>
          <div className="mt-4 h-64">
            {chartData.length ? (
              <ResponsiveContainer>
                <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c5f82a" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#c5f82a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#2a2b27" />
                  <XAxis dataKey="label" tick={{ fill: '#a3a59c', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis
                    domain={[Math.floor(minW - 1), Math.ceil(maxW + 1)]}
                    tick={{ fill: '#a3a59c', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#22231f',
                      border: '1px solid #33352f',
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: '#f2f3ee', fontWeight: 700 }}
                    formatter={(v) => [`${v} kg`, 'Kilo']}
                  />
                  <ReferenceLine y={profile.targetWeight} stroke="#c5f82a" strokeDasharray="4 4" strokeOpacity={0.6} />
                  <Area
                    type="monotone"
                    isAnimationActive={chartAnimation}
                    dataKey="kilo"
                    stroke="#c5f82a"
                    strokeWidth={2.5}
                    fill="url(#weightFill)"
                    dot={{ r: 3.5, fill: '#c5f82a', strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="grid h-full place-items-center text-sm text-muted">
                İlk kilo kaydını ekleyerek grafiği başlat.
              </p>
            )}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="font-extrabold">Kilo kaydı ekle</h2>
          <form onSubmit={submit} className="mt-3 grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-3">
            <Field label="Tarih">
              <Input
                type="date"
                value={date}
                max={today}
                onChange={(e) => setDate(e.target.value)}
                className="px-3 scheme-dark"
              />
            </Field>
            <Field label="Kilo (kg)">
              <Input
                type="number"
                step="0.1"
                min={20}
                max={400}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="ör. 80.5"
              />
            </Field>
            <Button type="submit" className="col-span-2" disabled={!weight}>
              Kaydet
            </Button>
          </form>
          <div className="mt-4 max-h-48 space-y-1 overflow-y-auto pr-1">
            {[...sorted].reverse().map((w) => (
              <div
                key={w.id}
                className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-surface-2"
              >
                <span className="text-zinc-300">
                  {formatDay(w.date, { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1">
                  <b>{w.weight} kg</b>
                  <IconButton
                    label="Kaydı sil"
                    onClick={() => deleteWeight(w.id)}
                    className="h-7 w-7 opacity-0 group-hover:opacity-100 hover:text-red-400"
                  >
                    <Trash2 size={13} />
                  </IconButton>
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-5 p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold">Son antrenmanlar</h2>
          <span className="text-xs text-muted">
            {myPosts} paylaşım · {logs.length} antrenman
          </span>
        </div>
        {logs.length ? (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {[...logs]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 6)
              .map((l) => (
                <li key={l.id} className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-2.5">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-lime/15 text-lime">
                    <Dumbbell size={15} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">{l.programName}</div>
                    <div className="text-xs text-muted">{l.date === today ? 'Bugün' : formatDay(l.date)}</div>
                  </div>
                </li>
              ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">Antrenman sayfasından bir programı “Tamamladım” olarak işaretle.</p>
        )}
      </Card>
    </div>
  )
}
