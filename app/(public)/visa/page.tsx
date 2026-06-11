import { Button } from "@/components/shared/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { formatCurrency } from "@/lib/utils/format";
import { getVisaServices } from "@/lib/services/content.service";

export default async function VisaPage() {
  const services = await getVisaServices();

  return (
    <main className="container-shell section-space">
      <SectionHeading
        eyebrow="Viza xidməti"
        title="Ölkələr üzrə sənəd checklist və müraciət strukturu"
        description="Admin paneldən əlavə və redaktə oluna bilən viza məlumatları."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {services.map((service) => (
          <article key={service.id} className="card-surface p-6">
            <h3 className="font-display text-2xl font-semibold text-navy">{service.country}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
            <div className="mt-5 flex items-center justify-between">
              <p className="font-display text-3xl font-bold text-navy">
                {formatCurrency(service.price, service.currency)}
              </p>
              <Button href={`/visa/${service.slug}`}>Ətraflı</Button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
