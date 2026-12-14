// Uygulamadaki veri modelleri (JSDoc ile)

/**
 * Kullanıcı profili
 * @typedef {Object} Profile
 * @property {string} name
 * @property {string} level - Başlangıç / Orta seviye / İleri seviye
 * @property {string} goal
 * @property {string} bio
 * @property {number} height - cm
 * @property {number} targetWeight - kg
 * @property {number} calorieGoal - kcal
 * @property {number} proteinGoal - g
 * @property {number} carbsGoal - g
 * @property {number} fatGoal - g
 */

/**
 * Paylaşım yorumu
 * @typedef {Object} Comment
 * @property {string} id
 * @property {string} author
 * @property {string} text
 * @property {string} createdAt - ISO tarih
 * @property {boolean} [isMine]
 */

/**
 * Egzersiz
 * @typedef {Object} Exercise
 * @property {string} id
 * @property {string} name
 * @property {number} sets
 * @property {number} reps
 */

/**
 * Paylaşımdaki beslenme özeti
 * @typedef {Object} NutritionSummary
 * @property {number} calories
 * @property {number} protein
 * @property {number} carbs
 * @property {number} fat
 * @property {string[]} items
 */

/**
 * Akıştaki paylaşım
 * @typedef {Object} Post
 * @property {string} id
 * @property {'experience' | 'workout' | 'nutrition'} type
 * @property {{ name: string, level: string }} author
 * @property {boolean} isMine
 * @property {string} createdAt - ISO tarih
 * @property {string} [editedAt]
 * @property {string} tag
 * @property {string} title
 * @property {string} body
 * @property {Exercise[]} [exercises] - Antrenman paylaşımında
 * @property {NutritionSummary} [nutrition] - Beslenme paylaşımında
 * @property {number} likes
 * @property {boolean} liked
 * @property {boolean} saved
 * @property {Comment[]} comments
 */

/**
 * Antrenman programı
 * @typedef {Object} Program
 * @property {string} id
 * @property {string} name
 * @property {string} focus
 * @property {string} day - Haftanın günü veya boş
 * @property {Exercise[]} exercises
 * @property {string} [sourcePostId] - Paylaşımdan kopyalandıysa
 */

/**
 * Beslenme günlüğündeki yiyecek
 * @typedef {Object} Meal
 * @property {string} id
 * @property {string} date - YYYY-MM-DD
 * @property {'Kahvaltı' | 'Öğle' | 'Akşam' | 'Ara öğün'} mealType
 * @property {string} name
 * @property {number} grams
 * @property {number} calories
 * @property {number} protein
 * @property {number} carbs
 * @property {number} fat
 */

/**
 * Kilo kaydı
 * @typedef {Object} WeightEntry
 * @property {string} id
 * @property {string} date - YYYY-MM-DD
 * @property {number} weight - kg
 */

/**
 * Tamamlanan antrenman
 * @typedef {Object} WorkoutLog
 * @property {string} id
 * @property {string} date - YYYY-MM-DD
 * @property {string} programId
 * @property {string} programName
 */

export {}
