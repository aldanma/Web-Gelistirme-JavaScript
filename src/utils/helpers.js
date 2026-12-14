export const uid = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`

// YYYY-MM-DD tarih anahtarı
export const dateKey = (date = new Date()) => {
  const d = new Date(date)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const addDays = (key, amount) => {
  const [y, m, d] = key.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setDate(date.getDate() + amount)
  return dateKey(date)
}

const parseKey = (key) => {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const formatDay = (key, opts = { day: 'numeric', month: 'long', weekday: 'long' }) =>
  parseKey(key).toLocaleDateString('tr-TR', opts)

export const shortDay = (key) => parseKey(key).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })

export const timeAgo = (iso) => {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000
  if (diff < 60) return 'az önce'
  if (diff < 3600) return `${Math.floor(diff / 60)} dakika önce`
  if (diff < 86400) return `${Math.floor(diff / 3600)} saat önce`
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)} gün önce`
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })
}

export const round1 = (n) => Math.round((Number(n) || 0) * 10) / 10

export const num = (v) => {
  const n = parseFloat(String(v).replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : 0
}

export const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toLocaleUpperCase('tr-TR'))
    .join('') || '?'

export const sumMacros = (items) =>
  items.reduce(
    (acc, i) => ({
      calories: acc.calories + (Number(i.calories) || 0),
      protein: acc.protein + (Number(i.protein) || 0),
      carbs: acc.carbs + (Number(i.carbs) || 0),
      fat: acc.fat + (Number(i.fat) || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  )

export const WEEK_DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']
export const MEAL_TYPES = ['Kahvaltı', 'Öğle', 'Akşam', 'Ara öğün']
export const LEVELS = ['Başlangıç', 'Orta seviye', 'İleri seviye']
export const POST_TYPES = {
  experience: { tag: '#FitnessYolculuğu' },
  workout: { tag: '#AntrenmanProgramı' },
  nutrition: { tag: '#BeslenmeGünlüğü' },
}

// Sınıf birleştirici
export const cx = (...classes) => classes.filter(Boolean).join(' ')

// Hareketi azalt tercihi açıksa grafik animasyonu kapalı
export const chartAnimation = !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
