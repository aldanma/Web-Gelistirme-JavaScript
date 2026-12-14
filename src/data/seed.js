import { addDays, dateKey } from '../utils/helpers'

const hoursAgo = (h) => new Date(Date.now() - h * 3600 * 1000).toISOString()
const today = dateKey()

export const seedProfile = {
  name: 'Ömer',
  level: 'Orta seviye',
  goal: 'Kas kazanımı',
  bio: 'Düzenli antrenman ve dengeli beslenme ile adım adım ilerliyorum.',
  height: 188,
  targetWeight: 89,
  calorieGoal: 2400,
  proteinGoal: 150,
  carbsGoal: 260,
  fatGoal: 70,
}

export const seedPosts = [
  {
    id: 'p1',
    type: 'experience',
    author: { name: 'Mert K.', level: 'Orta seviye' },
    isMine: false,
    createdAt: hoursAgo(2),
    tag: '#FitnessYolculuğu',
    title: '6 aylık gelişim sürecim',
    body: 'Spora başladığımda yaptığım en büyük hata sürekli program değiştirmekti. Düzenli çalışmaya başladığımda gelişimimi daha net görmeye başladım.',
    likes: 24,
    liked: false,
    saved: false,
    comments: [
      { id: 'c1', author: 'Selin A.', text: 'Çok doğru, istikrar her şey!', createdAt: hoursAgo(1.5) },
      { id: 'c2', author: 'Can T.', text: 'Hangi programı uyguluyorsun?', createdAt: hoursAgo(1.2) },
    ],
  },
  {
    id: 'p2',
    type: 'workout',
    author: { name: 'Arda Y.', level: 'İleri seviye' },
    isMine: false,
    createdAt: hoursAgo(4),
    tag: '#AntrenmanProgramı',
    title: 'Push Day — Göğüs, Omuz, Triceps',
    body: '',
    exercises: [
      { id: 'e1', name: 'Bench Press', sets: 4, reps: 10 },
      { id: 'e2', name: 'Incline Dumbbell Press', sets: 3, reps: 12 },
      { id: 'e3', name: 'Lateral Raise', sets: 3, reps: 15 },
      { id: 'e4', name: 'Triceps Pushdown', sets: 3, reps: 12 },
    ],
    likes: 38,
    liked: false,
    saved: false,
    comments: [],
  },
  {
    id: 'p3',
    type: 'nutrition',
    author: { name: 'Selin A.', level: 'Başlangıç' },
    isMine: false,
    createdAt: hoursAgo(7),
    tag: '#BeslenmeGünlüğü',
    title: 'Antrenman günü beslenmem',
    body: 'Protein hedefime ilk kez ulaştım. Öğünleri önceden hazırlamak çok işe yarıyor.',
    nutrition: {
      calories: 1840,
      protein: 132,
      carbs: 190,
      fat: 54,
      items: ['Yulaf ezmesi', 'Tavuk göğsü', 'Pirinç pilavı', 'Yoğurt'],
    },
    likes: 17,
    liked: false,
    saved: false,
    comments: [{ id: 'c3', author: 'Mert K.', text: 'Meal prep gerçekten hayat kurtarıyor.', createdAt: hoursAgo(6) }],
  },
  {
    id: 'p4',
    type: 'experience',
    author: { name: 'Can T.', level: 'Başlangıç' },
    isMine: false,
    createdAt: hoursAgo(26),
    tag: '#FitnessYolculuğu',
    title: 'İlk ayımda öğrendiklerim',
    body: 'Ağırlıktan önce formu oturtmak sakatlıkları önlüyor. Isınmayı asla atlamıyorum ve uyku düzenime dikkat ediyorum.',
    likes: 9,
    liked: false,
    saved: false,
    comments: [],
  },
]

export const seedPrograms = [
  {
    id: 'w1',
    name: 'Push Day',
    focus: 'Göğüs, Omuz, Triceps',
    day: 'Pazartesi',
    exercises: [
      { id: 'w1e1', name: 'Bench Press', sets: 4, reps: 10 },
      { id: 'w1e2', name: 'Overhead Press', sets: 3, reps: 10 },
      { id: 'w1e3', name: 'Lateral Raise', sets: 3, reps: 15 },
      { id: 'w1e4', name: 'Triceps Pushdown', sets: 3, reps: 12 },
    ],
  },
  {
    id: 'w2',
    name: 'Pull Day',
    focus: 'Sırt, Biceps',
    day: 'Çarşamba',
    exercises: [
      { id: 'w2e1', name: 'Barfiks', sets: 4, reps: 8 },
      { id: 'w2e2', name: 'Barbell Row', sets: 4, reps: 10 },
      { id: 'w2e3', name: 'Face Pull', sets: 3, reps: 15 },
      { id: 'w2e4', name: 'Dumbbell Curl', sets: 3, reps: 12 },
    ],
  },
  {
    id: 'w3',
    name: 'Leg Day',
    focus: 'Bacak, Karın',
    day: 'Cuma',
    exercises: [
      { id: 'w3e1', name: 'Squat', sets: 4, reps: 8 },
      { id: 'w3e2', name: 'Romanian Deadlift', sets: 3, reps: 10 },
      { id: 'w3e3', name: 'Leg Press', sets: 3, reps: 12 },
      { id: 'w3e4', name: 'Plank (sn)', sets: 3, reps: 45 },
    ],
  },
]

const meal = (id, date, mealType, name, grams, calories, protein, carbs, fat) => ({
  id,
  date,
  mealType,
  name,
  grams,
  calories,
  protein,
  carbs,
  fat,
})

export const seedMeals = [
  meal('m1', today, 'Kahvaltı', 'Yulaf ezmesi', 80, 300, 10, 54, 6),
  meal('m2', today, 'Öğle', 'Tavuk göğsü', 200, 330, 62, 0, 7),
  meal('m3', today, 'Öğle', 'Pirinç pilavı', 200, 260, 5, 52, 2),
  // Geçmiş günler
  meal('m4', addDays(today, -1), 'Kahvaltı', 'Yumurta (3 adet)', 150, 215, 19, 1, 15),
  meal('m5', addDays(today, -1), 'Öğle', 'Ton balıklı salata', 300, 420, 38, 18, 20),
  meal('m6', addDays(today, -1), 'Akşam', 'Kıyma makarna', 350, 780, 42, 90, 24),
  meal('m7', addDays(today, -1), 'Ara öğün', 'Muz', 120, 107, 1, 27, 0),
  meal('m8', addDays(today, -2), 'Kahvaltı', 'Yulaf ezmesi', 80, 300, 10, 54, 6),
  meal('m9', addDays(today, -2), 'Öğle', 'Mercimek çorbası', 300, 270, 15, 40, 6),
  meal('m10', addDays(today, -2), 'Akşam', 'Izgara somon', 200, 410, 44, 0, 26),
  meal('m11', addDays(today, -2), 'Akşam', 'Bulgur pilavı', 200, 300, 8, 60, 4),
  meal('m12', addDays(today, -3), 'Kahvaltı', 'Peynirli omlet', 200, 380, 26, 3, 29),
  meal('m13', addDays(today, -3), 'Öğle', 'Tavuk dürüm', 300, 610, 40, 62, 21),
  meal('m14', addDays(today, -3), 'Ara öğün', 'Protein shake', 300, 220, 30, 12, 5),
  meal('m15', addDays(today, -4), 'Kahvaltı', 'Yoğurt + granola', 250, 340, 18, 44, 10),
  meal('m16', addDays(today, -4), 'Akşam', 'Köfte + patates', 350, 720, 45, 55, 34),
  meal('m17', addDays(today, -5), 'Öğle', 'Kuru fasulye + pilav', 400, 640, 28, 102, 12),
  meal('m18', addDays(today, -5), 'Ara öğün', 'Badem (30 g)', 30, 174, 6, 6, 15),
  meal('m19', addDays(today, -6), 'Kahvaltı', 'Yulaf ezmesi', 80, 300, 10, 54, 6),
  meal('m20', addDays(today, -6), 'Akşam', 'Tavuk sote', 300, 450, 48, 20, 18),
]

export const seedWeights = [
  { id: 'g1', date: addDays(today, -70), weight: 89.5 },
  { id: 'g2', date: addDays(today, -56), weight: 88.0 },
  { id: 'g3', date: addDays(today, -42), weight: 86.7 },
  { id: 'g4', date: addDays(today, -28), weight: 85.0 },
  { id: 'g5', date: addDays(today, -14), weight: 83.5 },
  { id: 'g6', date: addDays(today, -3), weight: 83.0 },
]

export const seedWorkoutLogs = [
  { id: 'l1', date: addDays(today, -6), programId: 'w1', programName: 'Push Day' },
  { id: 'l2', date: addDays(today, -4), programId: 'w2', programName: 'Pull Day' },
  { id: 'l3', date: addDays(today, -2), programId: 'w3', programName: 'Leg Day' },
]
