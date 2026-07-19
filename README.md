# Article Frontend Application

Aplikasi frontend (SPA) untuk mengelola artikel, dibangun dengan **React (Vite)**, **Tailwind CSS v4**, dan **Axios**.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React (menggunakan Vite) |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Icons | Lucide React |

---

## Persyaratan

- Node.js 18+
- npm (atau yarn/pnpm)
- Backend Article Microservice berjalan (di localhost:8000)

---

## 1. Clone & Install Dependencies

```bash
# Clone repository (jika belum)
git clone https://github.com/udindwy/Frontend-Test.git
cd sharingvision-frontend

# Install semua dependencies
npm install
```

---

## 2. Konfigurasi Environment Variables

Aplikasi ini menggunakan Vite, sehingga environment variable harus menggunakan prefix `VITE_`.
Buat atau sesuaikan file `.env` di root project:

```env
VITE_API_URL=http://localhost:8000
```

*(URL di atas adalah default untuk backend FastAPI di lokal).*

---

## 3. Jalankan Server Development

```bash
npm run dev
```

Server akan berjalan di: **http://localhost:5173**

---

## 4. Build untuk Production

Untuk mem-build aplikasi menjadi file statis:

```bash
npm run build
```

Hasil build akan berada di dalam folder `dist/`.

---

## 5. Struktur Project

```
sharingvision-frontend/
├── public/
│   └── vite.svg        # Aset statis
├── src/
│   ├── api/            # Konfigurasi Axios dan pemanggilan endpoint backend (articleApi.js)
│   ├── components/     # Komponen UI (Navbar, Sidebar, Layout, ArticleTable, dll.)
│   ├── pages/          # Halaman aplikasi (AllPosts, AddNew, EditArticle, Preview)
│   ├── App.jsx         # Setup routing dengan React Router
│   ├── index.css       # Entry point untuk Tailwind CSS v4
│   └── main.jsx        # Entry point React DOM
├── .env                # Environment variables
├── package.json        # Dependencies & NPM scripts
├── vite.config.js      # Konfigurasi Vite
└── README.md
```

---

## 6. Fitur & Halaman Utama

| Halaman | Route | Deskripsi |
|---|---|---|
| **All Posts** | `/posts` | Menampilkan tabel artikel dengan tab filter status (Published, Drafts, Trashed). Memiliki fitur Edit dan Move to Trash. |
| **Add New** | `/posts/create` | Form untuk membuat artikel baru (title, content, category) dengan validasi sesuai backend. |
| **Edit Article** | `/posts/edit/:id` | Form untuk mengubah artikel yang sudah ada. |
| **Preview** | `/preview` | Tampilan mode baca (blog-style) untuk artikel yang berstatus publish. Dilengkapi dengan pagination. |

---

## 7. Desain & UX Responsif

Aplikasi dirancang agar responsif penuh pada Desktop maupun Mobile:
- **Sidebar**:
  - Desktop: Mendorong konten utama (push).
  - Mobile: Berupa overlay slide-in dengan efek backdrop blur.
- **Navbar**: Berisi hamburger menu untuk mengontrol sidebar dan profil user.
- **Tabel Artikel**: Tabel responsif yang menyembunyikan kolom kategori pada layar kecil dan menampilkan badge di bawah judul.
- **Feedback & Loading**: Dilengkapi dengan spinner loading, dialog konfirmasi saat menghapus, status empty (tidak ada data), dan penanganan error responsif dari API.

---

## 8. Integrasi dengan Backend

Aplikasi ini tidak menggunakan dummy data. Seluruh operasi (CRUD, filtering, pagination) diarahkan langsung ke REST API Backend FastAPI di port 8000 menggunakan **Axios**. Aplikasi ini juga dipastikan menangani CORS dan validasi HTTP 422 secara rapi ke UI.
