import { notFound } from "next/navigation";
import { BookingForm } from "@/components/forms/booking-form";
import { formatCurrency } from "@/lib/utils/format";
import { getVisaServiceBySlug } from "@/lib/services/content.service";

export default async function VisaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getVisaServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="container-shell section-space">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div className="card-surface p-8">
          <h1 className="font-display text-4xl font-bold text-navy">{service.country}</h1>
          <p className="mt-4 text-lg text-slate-600">{service.description}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-brand-50 p-5">
              <p className="text-sm text-slate-500">Qiymət</p>
              <p className="mt-2 font-display text-3xl font-bold text-navy">
                {formatCurrency(service.price, service.currency)}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Baxılma müddəti</p>
              <p className="mt-2 font-semibold text-navy">{service.processingTime}</p>
            </div>
          </div>
          <h2 className="mt-8 font-display text-2xl font-semibold text-navy">Tələb olunan sənədlər</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {service.requiredDocuments.map((document) => (
              <li key={document} className="rounded-2xl bg-slate-50 px-4 py-3">
                {document}
              </li>
            ))}
          </ul>
        </div>
        <BookingForm endpoint="/api/visa-requests" entityId={service.id} submitLabel="Qeydiyyatdan keç" />
      </div>
    </main>
  );
}
