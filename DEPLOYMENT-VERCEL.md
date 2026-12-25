# ARKANA EVENT ERP — All Vercel

## Arsitektur
Next.js App Router dan Route Handlers berjalan pada Vercel (Node.js Functions). Prisma ORM mengakses Prisma Postgres. Runtime memilih `DATABASE_URL_POOLED` lalu fallback `DATABASE_URL`; Prisma CLI/migration menggunakan `DATABASE_URL` direct. Docker hanya untuk development lokal.

## 1. Buat database
1. Buat project Vercel dan import repository dari root.
2. Tambahkan Prisma Postgres melalui https://vercel.com/marketplace/prisma/prisma-postgres
3. Buat database dan hubungkan ke project untuk Production.
4. Pastikan integrasi memasang `DATABASE_URL` (direct) dan `DATABASE_URL_POOLED` (pooled). Jangan menukar nilainya.
5. Gunakan database terpisah untuk Preview. Jangan biarkan branch preview yang belum direview menulis ke database production.

## 2. Deploy
Import repository dengan Root Directory `./` (root monorepo). `vercel.json` sudah mengatur install dan build command. Framework preset Next.js. Hubungkan Git, lalu deploy.

## 3. Environment Variables
Atur di Vercel Project → Settings → Environment Variables:
- `DATABASE_URL`: direct URL dari Prisma Postgres integration.
- `DATABASE_URL_POOLED`: pooled URL dari Prisma Postgres integration.
- `JWT_SECRET`: random secret minimal 32 karakter (buat dengan `openssl rand -base64 48`).
Redeploy setelah environment variable diubah.

## 4. Migration production
Dari komputer lokal:
```bash
corepack enable
pnpm install
pnpm exec vercel login
pnpm exec vercel link
pnpm exec vercel env pull .env.vercel.production --environment production
```
Pastikan `DATABASE_URL` di file tersebut benar-benar direct URL production. Lalu pada shell bash:
```bash
set -a
source .env.vercel.production
set +a
pnpm db:generate
pnpm db:deploy
```
Migration deploy hanya menjalankan migration SQL yang sudah ada dan di-commit pada `packages/database/prisma/migrations`. Bila belum ada migration pertama, buat dan review migration dari database development terlebih dahulu (`pnpm db:migrate`), commit folder migrations, lalu ulangi `pnpm db:deploy`. Jangan menjalankan seed development ke production tanpa proses provisioning admin yang aman.

## 5. Verifikasi
- `/api/health` — status koneksi database.
- `/` — login.
- `/dashboard` — dashboard setelah login.

## 6. Local development
```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev:web
```
Akses http://localhost:3000. Kosongkan `DATABASE_URL_POOLED` agar runtime lokal menggunakan Docker `DATABASE_URL`.

## Catatan keamanan dan cakupan
Route API memakai Node.js runtime dan sesi HttpOnly cookie. Ini baseline Phase 01: login, logout, sesi, health, daftar perusahaan dan pengguna. Belum mencakup seluruh CRUD ERP, reset password, MFA, undangan, rate limiting, audit semua aksi, dan pengujian beban. Jangan gunakan akun seed development untuk production.
