import { FlightSearchForm } from "@/components/forms/flight-search-form";
import { SectionHeading } from "@/components/shared/section-heading";

export default async function FlightsPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const hasQuery = Object.keys(params).length > 0;

  return (
    <main className="container-shell section-space">
      <SectionHeading
        eyebrow="Aviabilet axtarışı"
        title="Gələcək flight API inteqrasiyası üçün hazır nəticə strukturu"
        description="İlkin mərhələdə istifadəçi sorğusu və mock nəticə görünüşü, sonradan real provider service layer ilə əvəzlənə bilər."
      />
      <div className="mt-10">
        <FlightSearchForm />
      </div>
      <div className="mt-10 grid gap-6">
        {hasQuery ? (
          <div className="card-surface p-6">
            <p className="font-display text-2xl font-semibold text-navy">Sorğu nəticəsi placeholder</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {String(params.from ?? "Bakı")} - {String(params.to ?? "İstiqamət")} marşrutu üçün nəticə service layer hazırdır.
            </p>
          </div>
        ) : null}
      </div>
    </main>
  );
}
