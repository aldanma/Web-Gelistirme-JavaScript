# FitJourney

FitJourney, fitness ile ilgilenen bireylerin kişisel gelişim süreçlerini, antrenman programlarını, beslenme alışkanlıklarını ve spor deneyimlerini paylaşabildiği sosyal etkileşim odaklı bir web platformudur.

Farklı deneyim seviyelerindeki kullanıcılar birbirlerinin gelişim süreçlerinden faydalanabilir, haftalık antrenman programları oluşturabilir ve günlük beslenme kayıtlarını paylaşabilir.

- **Canlı demo:** https://web-gelistirme-javascriptt.netlify.app/
- **GitHub:** https://github.com/aldanma/Web-Geli-tirme-JavaScript

## Ekran Görüntüleri

### Keşfet

![Keşfet](screenshots/kesfet.png)

### Beslenme

![Beslenme](screenshots/beslenme.png)

### Antrenman

![Antrenman](screenshots/antrenman.png)

### Yolculuğum

![Yolculuğum](screenshots/yolculugum.png)

## Özellikler

- **Keşfet:** Deneyim, antrenman ve beslenme paylaşımları; filtreleme, arama, beğeni, yorum ve kaydetme
- **Yolculuğum:** Kilo gelişim grafiği, kilo kayıtları ve haftalık istatistikler
- **Antrenman:** Haftalık plan, program oluşturma/düzenleme, set ve tekrar ayarı, antrenmanı tamamlama
- **Beslenme:** Günlük beslenme günlüğü, makro takibi, hazır besin listesi, makro dağılımı ve 7 günlük kalori grafiği
- **Kayıtlar:** Kaydedilen paylaşımlar
- **Profil:** Kişisel bilgiler, günlük beslenme hedefleri, verileri sıfırlama
- Mobil uyumlu tasarım (mobilde alt menü)

## CRUD İşlemleri

| İşlem  | Deneyim paylaşımı      | Antrenman                  | Beslenme                |
| ------ | ---------------------- | -------------------------- | ----------------------- |
| Create | Deneyim yazısı oluştur | Program oluştur            | Öğün ekle               |
| Read   | Deneyimleri listele    | Programları listele        | Öğünleri listele        |
| Update | Yazıyı düzenle         | Set ve tekrarları değiştir | Besin miktarını düzenle |
| Delete | Yazıyı sil             | Programı sil               | Öğünü sil               |

Toplam 12 temel CRUD işlemi bulunur. Veriler tarayıcının LocalStorage alanında saklanır.

## Teknolojiler

| Teknoloji         | Kullanım amacı                       |
| ----------------- | ------------------------------------ |
| ReactJS           | Uygulamanın temel kütüphanesi        |
| Vite              | Proje oluşturma ve geliştirme ortamı |
| JavaScript (ES6+) | Uygulama mantığı                     |
| Tailwind CSS      | Arayüz tasarımı                      |
| React Router DOM  | Sayfalar arası geçiş                 |
| Lucide React      | Modern ikonlar                       |
| Recharts          | Gelişim ve beslenme grafikleri       |
| LocalStorage      | Verilerin saklanması                 |
| Git / GitHub      | Versiyon kontrolü                    |
| Netlify           | Projeyi yayına alma                  |

Geliştirme araçları: ESLint, Prettier, VS Code ayarları.

## Kurulum

Gereksinim: Node.js 20 veya üzeri.

```bash
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır.

## Komutlar

| Komut             | Açıklama                                 |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Geliştirme sunucusunu başlatır           |
| `npm run build`   | Yayın için `dist/` klasörüne derler      |
| `npm run preview` | Derlenmiş sürümü yerelde önizler         |
| `npm run lint`    | ESLint ile kod kontrolü yapar            |
| `npm run format`  | Prettier ile tüm dosyaları biçimlendirir |

## VS Code

Proje klasörü VS Code ile açıldığında `.vscode/` içindeki ayarlar devreye girer:

- Önerilen eklentiler: ESLint, Prettier, Tailwind CSS IntelliSense, ES7 React Snippets, Path Intellisense
- Kaydederken otomatik biçimlendirme ve ESLint düzeltmeleri
- `Ctrl+Shift+P` → **Tasks: Run Task** → `dev`, `build`, `lint`
- `F5` → **Chrome'da hata ayıkla**

## Klasör Yapısı

```
fitjourney/
├── .vscode/                VS Code ayarları
├── public/
│   └── favicon.svg         Site ikonu
├── screenshots/            README ekran görüntüleri
├── src/
│   ├── components/
│   │   ├── Composer.jsx    Paylaşım oluşturma kutusu
│   │   ├── Layout.jsx      Üst bar, yan menü, mobil menü, bildirimler
│   │   ├── PostCard.jsx    Paylaşım kartı, yorumlar, düzenleme
│   │   └── ui.jsx          Ortak arayüz bileşenleri
│   ├── context/
│   │   └── AppContext.jsx  Uygulama verisi ve CRUD fonksiyonları
│   ├── data/
│   │   ├── foods.js        Hazır besin listesi
│   │   └── seed.js         Örnek başlangıç verileri
│   ├── interfaces/
│   │   └── index.js        Veri modelleri (Post, Program, Meal…) JSDoc tanımları
│   ├── pages/              Sayfalar (Keşfet, Yolculuğum, Antrenman, Beslenme, Kayıtlar, Profil)
│   ├── utils/
│   │   └── helpers.js      Tarih ve hesaplama yardımcıları
│   ├── App.jsx             Sayfa yönlendirmeleri
│   ├── index.css           Tailwind ve tema renkleri
│   └── main.jsx            Giriş noktası
├── eslint.config.js
├── index.html
├── jsconfig.json
├── netlify.toml
├── package.json
└── vite.config.js
```

## Yayına Alma (Netlify)

Proje https://web-gelistirme-javascriptt.netlify.app/ adresinde yayındadır. `main` dalına yapılan her gönderimde Netlify siteyi otomatik günceller.

1. Projeyi GitHub'a gönderin.
2. Netlify'da **Add new site → Import an existing project** ile depoyu seçin.
3. Ayarlar `netlify.toml` dosyasından otomatik okunur (build: `npm run build`, klasör: `dist`).
