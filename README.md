# SmartBiz AI Frontend

Frontend production-ready untuk SmartBiz AI, aplikasi manajemen bisnis dan POS bagi UMKM Indonesia.

## Menjalankan Project

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`.

## Environment Variable

```env
NEXT_PUBLIC_API_BASE_URL=https://smartbiz-ai-be.vercel.app
```

## Struktur Penting

- `src/app`: routing App Router, landing, auth, dan halaman aplikasi.
- `src/components`: komponen UI dan halaman fitur.
- `src/services`: service API per domain.
- `src/lib/api.ts`: Axios instance dan interceptor JWT/401.
- `src/stores/auth-store.ts`: sesi autentikasi dengan Zustand persistence.

## Keamanan Token

Backend mengembalikan JWT melalui JSON dan belum menyediakan cookie HttpOnly. Token disimpan melalui Zustand persistence di penyimpanan browser agar sesi tetap tersedia setelah refresh. Konsekuensinya, token dapat diakses JavaScript dan berisiko dicuri jika terjadi XSS. Aplikasi tidak mencetak token ke console, membatasi rendering Markdown ke React, dan menghindari injeksi HTML mentah. Untuk keamanan yang lebih kuat, backend sebaiknya menyediakan cookie `HttpOnly`, `Secure`, dan `SameSite`.

## Pemeriksaan

```bash
npm run lint
npm run build
```
