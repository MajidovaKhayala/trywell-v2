import Link from "next/link";
import { CalendarDays, Edit3, ImagePlus, Plus, Search, Trash2, Users } from "lucide-react";
import { Button } from "@/components/shared/button";
import { getGroupTours } from "@/lib/services/content.service";
import { formatCurrency, formatDate } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

const inputClass =
  "h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 font-normal outline-none focus:border-brand-400 focus:bg-white";
const textareaClass =
  "min-h-24 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-brand-400 focus:bg-white";

type SearchParams = Record<string, string | string[] | undefined>;

function getParam(searchParams: SearchParams | undefined, key: string) {
  const value = searchParams?.[key];
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminGroupToursPage({
  searchParams
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const wasCreated = getParam(resolvedSearchParams, "created") === "1";
  const wasDeleted = getParam(resolvedSearchParams, "deleted") === "1";
  const groupTours = await getGroupTours();
  const totalSeats = groupTours.reduce((total, tour) => total + tour.seatCount, 0);
  const featuredCount = groupTours.filter((tour) => tour.featured).length;

  return (
    <main className="container-shell section-space">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Admin panel</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-navy">Qrup turları CRUD</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Buradan qrup tur əlavə edilir. Yadda saxlanan turlar public qrup tur axtarışında ölkə/şəhər, ay və nəfər
            sayına görə görünür.
          </p>
        </div>
        <Button href="/group-tours" variant="secondary">
          Public səhifəyə bax
        </Button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="card-surface p-5">
          <p className="text-sm text-slate-500">Aktiv qrup turu</p>
          <p className="mt-2 font-display text-3xl font-bold text-navy">{groupTours.length}</p>
        </div>
        <div className="card-surface p-5">
          <p className="text-sm text-slate-500">Ümumi yerlər</p>
          <p className="mt-2 font-display text-3xl font-bold text-navy">{totalSeats}</p>
        </div>
        <div className="card-surface p-5">
          <p className="text-sm text-slate-500">Featured turlar</p>
          <p className="mt-2 font-display text-3xl font-bold text-navy">{featuredCount}</p>
        </div>
      </div>

      {wasCreated ? (
        <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-700">
          Qrup turu uğurla əlavə olundu. İndi public qrup turları axtarışında görünür.
        </div>
      ) : null}

      {wasDeleted ? (
        <div className="mt-6 rounded-3xl border border-orange-200 bg-orange-50 px-5 py-4 text-sm font-semibold text-orange-700">
          Qrup turu silindi və public axtarışdan çıxarıldı.
        </div>
      ) : null}

      <section className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <form action="/api/admin/group-tours" className="card-surface p-6" method="post">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Plus className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">Yeni qrup tur əlavə et</h2>
              <p className="text-sm text-slate-500">Form artıq işləyir və turu admin data store-a yazır.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Tur adı
              <input className={inputClass} name="title" placeholder="Kapadokya turu" required />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Slug
              <input className={inputClass} name="slug" placeholder="kapadokya-turu" />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Ölkə
              <input className={inputClass} name="country" placeholder="Türkiyə" required />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Şəhər
              <input className={inputClass} name="city" placeholder="Kapadokya" required />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Başlama tarixi
              <input className={inputClass} name="startDate" required type="date" />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Bitmə tarixi
              <input className={inputClass} name="endDate" required type="date" />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Qiymət
              <input className={inputClass} name="price" placeholder="1290" required type="number" />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Yerlərin sayı
              <input className={inputClass} name="seatCount" placeholder="18" required type="number" />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Valyuta
              <input className={inputClass} defaultValue="AZN" name="currency" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700">
              <input className="h-4 w-4 rounded border-slate-300 text-brand-600" name="featured" type="checkbox" />
              Featured olaraq göstər
            </label>
          </div>

          <label className="mt-4 block space-y-2 text-sm font-semibold text-slate-700">
            Qısa təsvir
            <textarea className={textareaClass} name="summary" placeholder="Axtarış və kartlarda görünən qısa mətn" />
          </label>
          <label className="mt-4 block space-y-2 text-sm font-semibold text-slate-700">
            Proqram
            <textarea className={textareaClass} name="itinerary" placeholder="Gün-gün proqram və marşrut" />
          </label>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Daxil olan xidmətlər
              <textarea className={textareaClass} name="includedServices" placeholder="Hər xidməti vergül ilə ayır" />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              Daxil olmayan xidmətlər
              <textarea className={textareaClass} name="excludedServices" placeholder="Viza, şəxsi xərclər..." />
            </label>
          </div>

          <div className="mt-4 rounded-3xl border border-dashed border-brand-200 bg-brand-50/60 p-5">
            <div className="flex items-center gap-3 text-sm font-semibold text-brand-700">
              <ImagePlus className="h-5 w-5" />
              Şəkil URL
            </div>
            <input
              className="mt-3 h-12 w-full rounded-2xl border border-brand-100 bg-white px-4 text-sm outline-none focus:border-brand-400"
              name="imageUrl"
              placeholder="https://..."
            />
          </div>

          <Button className="mt-6 w-full" type="submit">
            Qrup turu yadda saxla
          </Button>
        </form>

        <section className="card-surface overflow-hidden">
          <div className="border-b border-slate-100 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">Yüklənmiş qrup turları</h2>
                <p className="mt-1 text-sm text-slate-500">Bu siyahı public qrup tur axtarışının data mənbəyidir.</p>
              </div>
              <div className="flex h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500">
                <Search className="h-4 w-4" />
                {groupTours.length} tur
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {groupTours.map((tour) => (
              <article key={tour.id} className="p-5 transition hover:bg-brand-50/40">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-navy">{tour.title}</h3>
                      {tour.featured ? (
                        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                          Featured
                        </span>
                      ) : null}
                      {tour.id.startsWith("admin-group-") ? (
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                          Admin
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-slate-500">
                      {tour.country} / {tour.city}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-brand-50"
                      href={`/group-tours/${tour.slug}`}
                      title="Public detail"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Link>
                    {tour.id.startsWith("admin-group-") ? (
                      <form action="/api/admin/group-tours/delete" method="post">
                        <input name="id" type="hidden" value={tour.id} />
                        <button
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-sm ring-1 ring-slate-200 transition hover:bg-red-50"
                          title="Sil"
                          type="submit"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </form>
                    ) : (
                      <button
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-300"
                        disabled
                        title="Seed data silinmir"
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                  <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2">
                    <CalendarDays className="h-4 w-4 text-brand-600" />
                    {formatDate(tour.startDate)} - {formatDate(tour.endDate)}
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2">
                    <Users className="h-4 w-4 text-brand-600" />
                    {tour.seatCount} yer
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-3 py-2 font-semibold text-navy">
                    {formatCurrency(tour.price, tour.currency)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
