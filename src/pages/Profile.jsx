import { useState } from 'react'
import { RotateCcw, Save } from 'lucide-react'
import { useApp } from '../context/AppContext'
import PostCard from '../components/PostCard'
import { Avatar, Button, Card, ConfirmModal, Field, Input, PageHeader, Select, Textarea } from '../components/ui'
import { LEVELS, num } from '../utils/helpers'

const GOALS = ['Kas kazanımı', 'Yağ yakımı', 'Kilo koruma', 'Kondisyon', 'Güç artışı']

export default function Profile() {
  const { profile, updateProfile, resetAll, posts, programs, logs } = useApp()
  const [form, setForm] = useState(profile)
  const [confirmReset, setConfirmReset] = useState(false)
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const myPosts = posts.filter((p) => p.isMine)

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    updateProfile({
      ...form,
      name: form.name.trim(),
      bio: form.bio.trim(),
      height: num(form.height),
      targetWeight: num(form.targetWeight),
      calorieGoal: Math.round(num(form.calorieGoal)),
      proteinGoal: Math.round(num(form.proteinGoal)),
      carbsGoal: Math.round(num(form.carbsGoal)),
      fatGoal: Math.round(num(form.fatGoal)),
    })
  }

  return (
    <div>
      <PageHeader title="Profil" subtitle="Bilgilerini ve günlük hedeflerini düzenle." />

      <Card className="mb-5 flex flex-wrap items-center gap-4 p-5">
        <Avatar name={profile.name} mine size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-extrabold">{profile.name}</h2>
          <p className="text-sm text-muted">
            {profile.level} · {profile.goal}
          </p>
          {profile.bio && <p className="mt-1 text-sm text-zinc-300">{profile.bio}</p>}
        </div>
        <div className="flex gap-6 text-center">
          {[
            ['Paylaşım', myPosts.length],
            ['Program', programs.length],
            ['Antrenman', logs.length],
          ].map(([l, v]) => (
            <div key={l}>
              <div className="text-xl font-extrabold text-lime">{v}</div>
              <div className="text-xs text-muted">{l}</div>
            </div>
          ))}
        </div>
      </Card>

      <form onSubmit={submit} className="grid gap-5 lg:grid-cols-2">
        <Card className="space-y-3 p-5">
          <h3 className="font-extrabold">Kişisel bilgiler</h3>
          <Field label="Ad">
            <Input value={form.name} onChange={(e) => set('name', e.target.value)} maxLength={30} required />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Seviye">
              <Select value={form.level} onChange={(e) => set('level', e.target.value)}>
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </Select>
            </Field>
            <Field label="Hedef">
              <Select value={form.goal} onChange={(e) => set('goal', e.target.value)}>
                {GOALS.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </Select>
            </Field>
            <Field label="Boy (cm)">
              <Input type="number" value={form.height} onChange={(e) => set('height', e.target.value)} />
            </Field>
            <Field label="Hedef kilo (kg)">
              <Input
                type="number"
                step="0.1"
                value={form.targetWeight}
                onChange={(e) => set('targetWeight', e.target.value)}
              />
            </Field>
          </div>
          <Field label="Hakkımda">
            <Textarea rows={3} value={form.bio} onChange={(e) => set('bio', e.target.value)} maxLength={200} />
          </Field>
        </Card>

        <Card className="flex flex-col p-5">
          <h3 className="font-extrabold">Günlük beslenme hedefleri</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Field label="Kalori (kcal)">
              <Input type="number" value={form.calorieGoal} onChange={(e) => set('calorieGoal', e.target.value)} />
            </Field>
            <Field label="Protein (g)">
              <Input type="number" value={form.proteinGoal} onChange={(e) => set('proteinGoal', e.target.value)} />
            </Field>
            <Field label="Karbonhidrat (g)">
              <Input type="number" value={form.carbsGoal} onChange={(e) => set('carbsGoal', e.target.value)} />
            </Field>
            <Field label="Yağ (g)">
              <Input type="number" value={form.fatGoal} onChange={(e) => set('fatGoal', e.target.value)} />
            </Field>
          </div>
          <div className="mt-auto flex flex-wrap justify-between gap-2 pt-5">
            <Button variant="danger" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={15} /> Verileri sıfırla
            </Button>
            <Button type="submit">
              <Save size={15} /> Kaydet
            </Button>
          </div>
        </Card>
      </form>

      <h3 className="mt-8 mb-3 font-extrabold">Paylaşımlarım</h3>
      {myPosts.length ? (
        <div className="max-w-2xl space-y-4">
          {myPosts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">Henüz bir paylaşım yapmadın. Keşfet sayfasından ilk paylaşımını oluştur.</p>
      )}

      <ConfirmModal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={() => setForm(resetAll())}
        title="Verileri sıfırla"
        message="Tüm paylaşımların, programların, öğünlerin ve kilo kayıtların silinip örnek verilere dönülecek."
        confirmText="Sıfırla"
      />
    </div>
  )
}
