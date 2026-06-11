import { TourCard } from "@/components/cards/tour-card";
import { SearchForm } from "@/components/forms/search-form";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeading } from "@/components/shared/section-heading";
import { getTours } from "@/lib/services/tour.service";
import type { TourFilters } from "@/types";

export default async function ToursPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters: TourFilters = {
    country: typeof params.country === "string" ? params.country : undefined,
    city: typeof params.city === "string" ? params.city : undefined,
    date: typeof params.date === "string" ? params.date : undefined,
    nights: typeof params.nights === "string" ? Number(params.nights) : undefined,
    priceMin: typeof params.priceMin === "string" ? Number(params.priceMin) : undefined,
    priceMax: typeof params.priceMax === "string" ? Number(params.priceMax) : undefined
  };

  const results = await getTours(filters);

  return (
    <main className="container-shell section-space">
      <SectionHeading
        eyebrow="Tur paketləri"
        title="Operatorlardan çəkilən outgoing təkliflər"
        description="Ana səhifədəki eyni axtarış sistemi burada da mövcuddur və filter nəticələrini dərhal yeniləyir."
      />

      <div className="mt-10">
        <SearchForm
          className="bg-white"
          defaultValues={{
            country: filters.country,
            city: filters.city,
            date: filters.date,
            nights: filters.nights,
            priceMin: filters.priceMin,
            priceMax: filters.priceMax
          }}
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {results.length ? (
          results.map((tour) => <TourCard key={tour.id} tour={tour} />)
        ) : (
          <div className="lg:col-span-3">
            <EmptyState
              title="Uyğun tur tapılmadı"
              description="Filtrləri bir qədər genişləndirərək yenidən axtarış edin."
              ctaHref="/tours"
              ctaLabel="Filtrləri sıfırla"
            />
          </div>
        )}
      </div>
    </main>
  );
}
