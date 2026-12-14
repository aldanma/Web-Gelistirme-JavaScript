import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { seedMeals, seedPosts, seedProfile, seedPrograms, seedWeights, seedWorkoutLogs } from '../data/seed'
import { dateKey, uid } from '../utils/helpers'

/** @typedef {import('../interfaces').Profile} Profile */
/** @typedef {import('../interfaces').Post} Post */
/** @typedef {import('../interfaces').Program} Program */
/** @typedef {import('../interfaces').Exercise} Exercise */
/** @typedef {import('../interfaces').Meal} Meal */
/** @typedef {import('../interfaces').WeightEntry} WeightEntry */
/** @typedef {import('../interfaces').WorkoutLog} WorkoutLog */

const AppContext = createContext(null)

const STORAGE_PREFIX = 'fitjourney:'
const KEYS = ['profile', 'posts', 'programs', 'meals', 'weights', 'logs']

// LocalStorage'a bağlı state
function useLocalStorage(key, initialValue) {
  const storageKey = STORAGE_PREFIX + key
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      return raw ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // depolama hatası
    }
  }, [storageKey, value])

  return [value, setValue]
}

export function AppProvider({ children }) {
  /** @type {[Profile, Function]} */
  const [profile, setProfile] = useLocalStorage('profile', seedProfile)
  /** @type {[Post[], Function]} */
  const [posts, setPosts] = useLocalStorage('posts', seedPosts)
  /** @type {[Program[], Function]} */
  const [programs, setPrograms] = useLocalStorage('programs', seedPrograms)
  /** @type {[Meal[], Function]} */
  const [meals, setMeals] = useLocalStorage('meals', seedMeals)
  /** @type {[WeightEntry[], Function]} */
  const [weights, setWeights] = useLocalStorage('weights', seedWeights)
  /** @type {[WorkoutLog[], Function]} */
  const [logs, setLogs] = useLocalStorage('logs', seedWorkoutLogs)
  const [toast, setToast] = useState(null)

  const notify = useCallback((message) => {
    setToast({ id: uid(), message })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(t)
  }, [toast])

  // Paylaşım CRUD
  /** @param {Partial<Post>} data */
  const addPost = (data) => {
    const post = {
      id: uid(),
      author: { name: profile.name, level: profile.level },
      isMine: true,
      createdAt: new Date().toISOString(),
      likes: 0,
      liked: false,
      saved: false,
      comments: [],
      ...data,
    }
    setPosts((prev) => [post, ...prev])
    notify('Paylaşımın yayınlandı')
  }

  /** @param {string} id @param {Partial<Post>} changes */
  const updatePost = (id, changes) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes, editedAt: new Date().toISOString() } : p)))
    notify('Paylaşım güncellendi')
  }

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id))
    notify('Paylaşım silindi')
  }

  const toggleLike = (id) =>
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p)),
    )

  const toggleSave = (id) => {
    const post = posts.find((p) => p.id === id)
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p)))
    if (post) notify(post.saved ? 'Kayıtlardan çıkarıldı' : 'Kayıtlara eklendi')
  }

  const addComment = (postId, text) =>
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: uid(), author: profile.name, text, createdAt: new Date().toISOString(), isMine: true },
              ],
            }
          : p,
      ),
    )

  const deleteComment = (postId, commentId) =>
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, comments: p.comments.filter((c) => c.id !== commentId) } : p)),
    )

  // Program CRUD
  /** @param {Omit<Program, 'id'>} data */
  const addProgram = (data) => {
    setPrograms((prev) => [...prev, { id: uid(), ...data }])
    notify('Program oluşturuldu')
  }

  /** @param {string} id @param {Partial<Program>} changes @param {boolean} [silent] */
  const updateProgram = (id, changes, silent = false) => {
    setPrograms((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes } : p)))
    if (!silent) notify('Program güncellendi')
  }

  const deleteProgram = (id) => {
    setPrograms((prev) => prev.filter((p) => p.id !== id))
    notify('Program silindi')
  }

  /** @param {string} programId @param {string} exerciseId @param {Partial<Exercise>} changes */
  const updateExercise = (programId, exerciseId, changes) =>
    setPrograms((prev) =>
      prev.map((p) =>
        p.id === programId
          ? { ...p, exercises: p.exercises.map((e) => (e.id === exerciseId ? { ...e, ...changes } : e)) }
          : p,
      ),
    )

  // Paylaşılan programı kopyala
  /** @param {Post} post */
  const saveProgramFromPost = (post) => {
    const exists = programs.some((p) => p.sourcePostId === post.id)
    if (exists) {
      notify('Bu program zaten programlarında')
      return
    }
    const [name, focus = ''] = post.title.split(/\s+[—-]\s+/)
    setPrograms((prev) => [
      ...prev,
      {
        id: uid(),
        name,
        focus,
        day: '',
        sourcePostId: post.id,
        exercises: post.exercises.map((e) => ({ ...e, id: uid() })),
      },
    ])
    notify('Program, antrenmanlarına eklendi')
  }

  /** @param {Program} program */
  const logWorkout = (program) => {
    const today = dateKey()
    if (logs.some((l) => l.date === today && l.programId === program.id)) {
      notify('Bu antrenmanı bugün zaten tamamladın')
      return
    }
    setLogs((prev) => [...prev, { id: uid(), date: today, programId: program.id, programName: program.name }])
    notify(`${program.name} tamamlandı 💪`)
  }

  // Öğün CRUD
  /** @param {Omit<Meal, 'id'>} data */
  const addMeal = (data) => {
    setMeals((prev) => [...prev, { id: uid(), ...data }])
    notify('Yiyecek eklendi')
  }

  /** @param {string} id @param {Partial<Meal>} changes */
  const updateMeal = (id, changes) => {
    setMeals((prev) => prev.map((m) => (m.id === id ? { ...m, ...changes } : m)))
    notify('Yiyecek güncellendi')
  }

  const deleteMeal = (id) => {
    setMeals((prev) => prev.filter((m) => m.id !== id))
    notify('Yiyecek silindi')
  }

  // Kilo kayıtları
  /** @param {string} date @param {number} weight */
  const addWeight = (date, weight) => {
    setWeights((prev) => {
      const without = prev.filter((w) => w.date !== date)
      return [...without, { id: uid(), date, weight }].sort((a, b) => a.date.localeCompare(b.date))
    })
    notify('Kilo kaydedildi')
  }

  const deleteWeight = (id) => setWeights((prev) => prev.filter((w) => w.id !== id))

  // Profil
  /** @param {Partial<Profile>} changes */
  const updateProfile = (changes) => {
    setProfile((prev) => ({ ...prev, ...changes }))
    // Kendi gönderilerini güncelle
    setPosts((prev) =>
      prev.map((p) =>
        p.isMine ? { ...p, author: { name: changes.name ?? profile.name, level: changes.level ?? profile.level } } : p,
      ),
    )
    notify('Profil kaydedildi')
  }

  const resetAll = () => {
    KEYS.forEach((k) => localStorage.removeItem(STORAGE_PREFIX + k))
    setProfile(seedProfile)
    setPosts(seedPosts)
    setPrograms(seedPrograms)
    setMeals(seedMeals)
    setWeights(seedWeights)
    setLogs(seedWorkoutLogs)
    notify('Veriler örnek verilere sıfırlandı')
    return seedProfile
  }

  const value = {
    profile,
    posts,
    programs,
    meals,
    weights,
    logs,
    toast,
    addPost,
    updatePost,
    deletePost,
    toggleLike,
    toggleSave,
    addComment,
    deleteComment,
    addProgram,
    updateProgram,
    deleteProgram,
    updateExercise,
    saveProgramFromPost,
    logWorkout,
    addMeal,
    updateMeal,
    deleteMeal,
    addWeight,
    deleteWeight,
    updateProfile,
    resetAll,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp, AppProvider içinde kullanılmalı')
  return ctx
}
