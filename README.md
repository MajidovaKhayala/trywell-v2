# Trywell.az

Trywell Turizm Agentliyi üçün Next.js 14, TypeScript, Tailwind CSS və Prisma əsasında qurulmuş outgoing turizm platforması skeleti.

## Texnologiyalar

- Next.js 14 App Router
- React 18 + TypeScript
- Tailwind CSS
- Prisma + PostgreSQL
- NextAuth üçün JWT əsaslı placeholder konfiqurasiya
- Adapter/service pattern ilə tour operator inteqrasiyası

## Struktura daxildir

- Ana səhifə, tur list/detail, qrup tur list/detail
- Viza, blog, community, about, contact və admin səhifələri
- Prisma schema və seed script
- API route-lar: booking, group tour request, visa request, contact, tours search, community
- SEO: metadata, sitemap, robots.txt
- WhatsApp floater, loading skeleton, empty/error state komponentləri

## Başlatmaq üçün

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

## Qovluq quruluşu

```text
app/
  (public)/
  admin/
  api/
components/
  cards/
  forms/
  layout/
  shared/
lib/
  adapters/
  data/
  email/
  repositories/
  services/
prisma/
types/
```

## Genişlənmə nöqtələri

- `lib/services/operators/*` daxilində real Summertour/Funsun API mapping
- `lib/repositories/*` daxilində mock yazıları Prisma ilə əvəz etmək
- `lib/auth.ts` daxilində provider və credentials auth aktivləşdirmək
- `app/admin/*` route-larında real CRUD form və table komponentləri yaratmaq
- flight və payment provider service layer-larını əlavə etmək
