import Image from "next/image";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/forms/booking-form";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { getGroupTourBySlug } from "@/lib/services/content.service";

export const dynamic = "force-dynamic";

export default async function GroupTourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = await getGroupTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  return (
    <main className="container-shell section-space">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="relative h-[420px] overflow-hidden rounded-[32px]">
            <Image alt={tour.title} className="object-cover" fill src={tour.images[0]} />
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold text-navy">{tour.title}</h1>
          <p className="mt-3 text-lg text-slate-600">
            {tour.country}, {tour.city} • {formatDate(tour.startDate)} - {formatDate(tour.endDate)}
          </p>
          <div className="mt-8 card-surface p-6">
            <h2 className="font-display text-2xl font-semibold text-navy">Proqram</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{tour.itinerary}</p>
          </div>
        </div>
        <aside className="space-y-6">
          <div className="card-surface p-6">
            <p className="font-display text-4xl font-bold text-navy">
              {formatCurrency(tour.price, tour.currency)}
            </p>
            <p className="mt-3 text-sm text-slate-600">{tour.seatCount} yer mövcuddur</p>
          </div>
          <BookingForm endpoint="/api/group-tour-requests" entityId={tour.id} submitLabel="Sorğu göndər" />
        </aside>
      </div>
    </main>
  );
}
