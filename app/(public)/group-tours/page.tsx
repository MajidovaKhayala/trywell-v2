import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { GroupTourCard } from "@/components/cards/group-tour-card";
import { Button } from "@/components/shared/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { getGroupTours } from "@/lib/services/content.service";

export const dynamic = "force-dynamic";

type SearchParams = Record<string, string | string[] | undefined>;

function getParam(searchParams: SearchParams, key: string) {
  const value = searchParams[key];
  return Array.isArray(value) ? value[0] : value;
}

function formatMonthLabel(month: string) {
  const date = new Date(`${month}-01T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return month;
  }

  return new Intl.DateTimeFormat("az-AZ", {
    month: "long",
    year: "numeric"
  }).format(date);
}

export default async function GroupToursPage({
  searchParams
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const destination = getParam(resolvedSearchParams, "destination") ?? "";
  const month = getParam(resolvedSearchParams, "month") ?? "";
  const travelers = getParam(resolvedSearchParams, "travelers") ?? "";
  const travelerCount = Number.parseInt(travelers, 10);

  const allTours = await getGroupTours();
  const tours = await getGroupTours({
    destination,
    month,
    travelers: Number.isFinite(travelerCount) ? travelerCount : undefined
  });
  const destinations = Array.from(
    new Map(
      allTours.map((tour) => [
        `${tour.country} ${tour.city}`,
        { label: `${tour.country} / ${tour.city}`, value: `${tour.country} ${tour.city}` }
      ])
    ).values()
  );
  const months = Array.from(new Set(allTours.map((tour) => tour.startDate.slice(0, 7)))).sort();
  const hasFilters = Boolean(destination || month || travelers);

  return (
    <main className="section-space">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Qrup turları"
          title="Tarixə, istiqamətə və nəfər sayına görə qrup tur tap"
          description="Admin paneldən əlavə olunan qrup turları bu axtarış formunda ölkə/şəhər, ay və sərnişin sayına görə görünür."
        />

        <form
          className="mt-10 rounded-[2rem] border border-white/80 bg-white/95 p-4 shadow-soft backdrop-blur"
          action="/group-tours"
        >
          <div className="mb-4 flex items-center gap-2 px-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            <SlidersHorizontal className="h-4 w-4" />
            Qrup tur axtarışı
          </div>
          <div className="grid gap-3 lg:grid-cols-[1.2fr_0.9fr_0.8fr_auto_auto]">
            <label className="sr-only" htmlFor="destination">
              Ölkə və şəhər
            </label>
            <select
              className="h-14 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-ink outline-none transition focus:border-brand-400 focus:bg-white"
              defaultValue={destination}
              id="destination"
              name="destination"
            >
              <option value="">Ölkə və şəhər seç</option>
              {destinations.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="month">
              Tarix
            </label>
            <select
              className="h-14 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-ink outline-none transition focus:border-brand-400 focus:bg-white"
              defaultValue={month}
              id="month"
              name="month"
            >
              <option value="">Ay seç</option>
              {months.map((item) => (
                <option key={item} value={item}>
                  {formatMonthLabel(item)}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="travelers">
              Nəfər sayı
            </label>
            <input
              className="h-14 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white"
              defaultValue={travelers}
              id="travelers"
              min={1}
              name="travelers"
              placeholder="Nəfər sayı"
              type="number"
            />

            <Button className="h-14 justify-center" type="submit">
              <Search className="h-4 w-4" />
              Axtar
            </Button>
            {hasFilters ? (
              <Link
                className="inline-flex h-14 items-center justify-center rounded-2xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
                href="/group-tours"
              >
                Təmizlə
              </Link>
            ) : null}
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            {hasFilters ? "Axtarış nəticələri" : "Bütün aktiv qrup turları"}:{" "}
            <span className="font-semibold text-navy">{tours.length} tur</span>
          </p>
          <p className="text-sm text-slate-500">
            Nəfər sayı seçildikdə yalnız kifayət qədər boş yeri olan turlar göstərilir.
          </p>
        </div>

        {tours.length > 0 ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {tours.map((tour) => (
              <GroupTourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[2rem] border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-soft">
            <p className="font-display text-2xl font-bold text-navy">Bu seçimə uyğun qrup tur tapılmadı</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
              Tarixi və ya nəfər sayını dəyişərək yenidən yoxla. Admin paneldən həmin ay və istiqamət üçün yeni qrup
              tur əlavə edildikdə burada avtomatik görünəcək.
            </p>
            <Button className="mt-6" href="/group-tours" variant="secondary">
              Bütün turlara bax
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
