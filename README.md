# ARKANA EVENT ERP — Phase 01

Starter monorepo untuk fondasi ERP ARKANA EVENT: Next.js, NestJS, PostgreSQL, Prisma, Redis, JWT authentication, RBAC, company/branch management, dan audit log.

## Prasyarat
- Node.js 20+
- pnpm 9+
- Docker Desktop / Docker Engine dengan Docker Compose

## 1. Persiapan
```bash
cp .env.example .env
corepack enable
pnpm install
docker compose up -d
```

## 2. Database
```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

## 3. Jalankan aplikasi
Terminal 1:
```bash
pnpm dev:api
```
Terminal 2:
```bash
pnpm dev:web
```

Buka:
- ERP: http://localhost:3000
- API: http://localhost:3001/api/v1
- Swagger: http://localhost:3001/api/docs
- Prisma Studio: `pnpm db:studio`

## Akun awal (development only)
- Email: `admin@arkanaevent.local`
- Password: `ArkanaDev!2026`

Ganti password dan JWT_SECRET sebelum deployment. Kredensial ini hanya untuk development lokal.

## Logo
Letakkan file logo resmi Anda di `apps/web/public/arkana-logo.png`. Jika belum tersedia, antarmuka memakai wordmark teks ARKANA sebagai fallback.

## Catatan keamanan
- `.env` tidak boleh di-commit.
- Gunakan JWT secret acak minimal 32 karakter.
- Batasi CORS dan konfigurasi cookie sesuai domain saat deployment.
- Tambahkan MFA, backup terenkripsi, monitoring, dan pengujian pemulihan sebelum production.
- Modul keuangan, payroll, pembayaran, dan data sensitif belum termasuk Phase 01.


## Menggunakan database cloud dari Vercel

1. Buat project di Vercel dan hubungkan repository Git.
2. Dari Vercel Marketplace, tambahkan **Prisma Postgres** ke project.
3. Hubungkan resource database ke environment Production dan Preview yang sesuai.
4. Pastikan variabel berikut tersedia di Vercel:
   - `DATABASE_URL`: koneksi direct untuk migration dan tooling.
   - `DATABASE_URL_POOLED`: koneksi pooled untuk request aplikasi.
   - `JWT_SECRET`: secret acak minimal 32 karakter.
5. Redeploy setelah menambahkan atau mengubah environment variables.

PrismaService pada API menggunakan `DATABASE_URL_POOLED` untuk trafik aplikasi dan fallback ke `DATABASE_URL`. Prisma CLI tetap memakai `DATABASE_URL` yang direct.

### Menjalankan migration ke database Vercel

Untuk menjalankan migration dari komputer lokal:
```bash
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

Gunakan `DATABASE_URL` direct dari integrasi Prisma Postgres untuk proses migration. Jangan memakai URL pooled untuk migration. Jangan memasukkan credential database ke Git atau membagikannya di chat.

Untuk menarik environment variables Vercel ke komputer:
```bash
pnpm add -D vercel
pnpm exec vercel link
pnpm exec vercel env pull .env.local
```

Pastikan `DATABASE_URL` di `.env.local` menunjuk ke database yang memang ingin dimigrasikan. Perintah `vercel env pull` dapat menarik nilai environment sesuai environment yang dipilih saat konfigurasi CLI.

### Local Docker tetap tersedia

Untuk pengembangan offline/lokal, gunakan `.env` dengan `DATABASE_URL` Docker seperti contoh di atas. Jika ingin runtime lokal memakai database cloud, isi `DATABASE_URL_POOLED` pada environment lokal. Jangan jalankan seed development ke database production tanpa pemeriksaan terlebih dahulu.


## Deployment All Vercel
Lihat [DEPLOYMENT-VERCEL.md](./DEPLOYMENT-VERCEL.md).
