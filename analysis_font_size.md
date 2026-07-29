# Analisis Tipografi (Font Size) Komprehensif

Berikut adalah analisis mendalam mengenai seluruh pengaturan `font-size` yang digunakan di dalam proyek, baik yang terpusat di CSS global, di CSS per-komponen, maupun langsung di dalam TSX (Tailwind/inline).

## 1. Skala Global (`globals.css`)
Pada file ini, Anda mendefinisikan sistem utama.
- `--text-h1`: **clamp(2.5rem, 4vw, 3.5rem)**
- `--text-h2`: **clamp(2rem, 3vw, 2.5rem)**
- `--text-h3`: **clamp(1.5rem, 2.5vw, 2rem)**
- `--text-h4`: **clamp(1.2rem, 1.8vw, 1.5rem)**
- `--text-body`: **clamp(0.85rem, 1vw, 0.95rem)**
- `--text-giant`: **clamp(6rem, 12vw, 16rem)**
- `--font-size-h1-desktop`: **clamp(2.5rem, 4vw, 3.5rem)**
- `--font-size-h1-mobile`: **2rem**
- `--font-size-h2-desktop`: **clamp(2rem, 3vw, 2.5rem)**
- `--font-size-h2-mobile`: **1.6rem**
- `--font-size-h3-desktop`: **clamp(1.5rem, 2.5vw, 2rem)**
- `--font-size-h3-mobile`: **1.25rem**
- `--font-size-h4-desktop`: **clamp(1.2rem, 1.8vw, 1.5rem)**
- `--font-size-h4-mobile`: **1.1rem**
- `--font-size-h5-desktop`: **clamp(1rem, 1.2vw, 1.2rem)**
- `--font-size-h5-mobile`: **0.95rem**
- `--font-size-h6-desktop`: **clamp(0.9rem, 1vw, 1rem)**
- `--font-size-h6-mobile`: **0.85rem**
- `--font-size-body-desktop`: **clamp(0.85rem, 1vw, 0.95rem)**
- `--font-size-body-mobile`: **0.8rem**
- `--font-size-small-desktop`: **0.75rem**
- `--font-size-small-mobile`: **0.7rem**
- `--font-size-mini-desktop`: **0.65rem**
- `--font-size-mini-mobile`: **0.6rem**
- `--font-size-micro-desktop`: **0.55rem**
- `--font-size-micro-mobile`: **0.5rem**
- `--text-hero-giant-desktop`: **clamp(8rem, 15vw, 12rem)**
- `--text-hero-giant-mobile`: **5rem**
- `--text-mulatama-desktop`: **12vw**
- `--text-mulatama-mobile`: **15vw**
- `--font-size-adaptive-md`: **clamp(0.8rem, 1.2vw, 1rem)**
- `--font-size-huge`: **clamp(2.5rem, 8vw, 6rem)**
- `--text-giant`: **clamp(4rem, 15vw, 6rem)**

## 2. Pengaturan Font Size di File CSS Komponen
Berikut adalah nilai `font-size` yang di-hardcode (atau menggunakan variabel) di dalam file CSS tiap komponen:

### `app\home.css`
- `clamp(4.5rem, 12vw, 15rem)`
- `clamp(2rem, 3.5vw, 4rem)`
- `clamp(1.8rem, 4vw, 4.5rem)`
- `clamp(2.5rem, 4vw, 4rem)`
- `0.7rem`
- `9.5vw`
- `0.85rem`
- `1rem`
- `clamp(2rem, 3.5vw, 3.2rem)`
- `1.1rem`
- `1.5rem`
- `1.25rem`
- `0.9rem`
- `clamp(0.9rem, 3.5vw, 1.2rem)`
- `clamp(2.5rem, 10vw, 3.5rem)`
- `12vw`

### `components\layout\Footer.css`
- `var(--font-size-small-desktop)`
- `15vw`
- `var(--font-size-body-desktop)`
- `var(--font-size-mini-desktop)`
- `16vw`
- `var(--font-size-small-mobile)`
- `var(--font-size-micro-mobile)`

### `components\layout\Navbar.css`
- `var(--font-size-small-desktop)`
- `1.1em`
- `clamp(1.2rem, 4dvh, 2rem)`
- `0.7em`
- `var(--font-size-small-mobile)`
- `var(--font-size-micro-mobile)`
- `var(--font-size-small-mobile)`
- `var(--font-size-micro-desktop)`
- `var(--font-size-h3-mobile)`

### `components\sections\ContactSection.css`
- `clamp(1.8rem, 3vw, 2.5rem)`

### `components\sections\JournalSection.css`
- `var(--font-size-small-desktop)`
- `var(--font-size-micro-desktop)`
- `var(--font-size-small-desktop)`
- `0.75rem`
- `var(--font-size-h5-mobile)`
- `var(--font-size-mini-mobile)`
- `var(--font-size-small-mobile)`

### `components\sections\ServicesSection.css`
- `calc(var(--font-size-body-desktop) * 1.5)`
- `var(--font-size-h4-desktop)`
- `clamp(1rem, 1.5vw, 1.5rem)`

### `components\sections\WalkingBannerSection.css`
- `var(--font-size-small-desktop)`

### `components\sections\WorksSection.css`
- `var(--text-small-desktop)`
- `var(--font-size-h4-desktop)`
- `var(--font-size-small-desktop)`
- `var(--font-size-h4-desktop)`
- `var(--font-size-body-desktop)`
- `var(--font-size-body-desktop)`
- `var(--font-size-small-desktop)`
- `var(--font-size-body-desktop)`
- `var(--font-size-body-desktop)`
- `1.3rem`
- `0.85rem`
- `var(--text-heading-sm)`
- `var(--text-heading-sm)`
- `1.1rem`
- `var(--font-size-micro-desktop)`
- `var(--font-size-mini-desktop)`
- `var(--font-size-body-desktop)`
- `clamp(1.2rem, 5vw, 1.8rem) !important`
- `var(--font-size-mini-mobile)`
- `var(--font-size-micro-mobile)`
- `var(--font-size-mini-mobile)`
- `var(--font-size-small-mobile)`
- `var(--font-size-h4-mobile) !important`

### `components\ui\Logo.css`
- `1.5rem`
- `1.3rem`

## 3. Pengaturan Font Size di File TSX (Tailwind / Inline)
Berikut adalah utility classes (seperti `text-xl`, `text-[...]`) yang ditemukan pada komponen TSX:

### `app\error.tsx`
- `text-5xl`
- `text-[var(--color-text-light)]`
- `text-[var(--color-text)]`

### `app\not-found.tsx`
- `text-xl`
- `text-5xl`
- `text-[var(--color-text-light)]`

### `components\sections\ContactSection.tsx`
- `text-[var(--color-text)]`
- `text-[length:var(--font-size-h3-desktop)]`
- `text-[var(--color-text-light)]`

### `components\sections\JournalSection.tsx`
- `text-[0.85rem]`
- `text-xs`

### `components\sections\SimpleHeroSection.tsx`
- `text-[var(--text-mulatama-mobile)]`

### `components\sections\WorksSection.tsx`
- `text-[var(--color-text-light)]`
- `text-sm`

### `components\ui\Logo.tsx`
- `text-[0.4em]`

## 4. Kesimpulan dan Identifikasi Inkonsistensi

Berdasarkan data di atas, terdapat percampuran yang sangat tinggi antara:
1. **Variabel CSS Global:** (Contoh: `var(--font-size-h1-desktop)`)
2. **Ukuran Hardcode di CSS:** (Contoh: `15vw`, `9.5vw`, `clamp(4.5rem, 12vw, 15rem)`)
3. **Tailwind Classes:** (Contoh: `text-5xl`, `text-[var(--text-mulatama-mobile)]`)

**Dampak:**
- Ukuran heading di Home (`home.css`) diatur dengan persentase layar statis (`vw`) dan `clamp` yang angkanya berbeda dengan `globals.css`.
- Footer menggunakan ukuran ekstrim `15vw` dan `16vw` yang tidak masuk ke sistem manapun.
- TSX menggunakan utility `text-5xl` yang membawa default ukuran Tailwind (3rem), bukan skala yang di-set di globals.

**Solusi:**
Untuk mencapai konsistensi "heading-1, heading-2", semua ukuran hardcode (`vw`, `clamp` spesifik) di CSS komponen dan Tailwind class (`text-5xl`) harus diganti dengan memanggil variabel yang berpusat di `globals.css`.
