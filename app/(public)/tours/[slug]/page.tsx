import Image from "next/image";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/forms/booking-form";
import { RatingStars } from "@/components/community/rating-stars";
import { Badge } from "@/components/shared/badge";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { getTourBySlug } from "@/lib/services/tour.service";
import { getReviewsByTarget } from "@/lib/services/content.service";

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  const reviews = await getReviewsByTarget(tour?.id);

  if (!tour) {
    notFound();
  }

  return (
    <main className="container-shell section-space">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="relative h-[420px] overflow-hidden rounded-[32px]">
            <Image alt={tour.title} className="object-cover" fill src={tour.heroImage} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Badge>{tour.operator.name}</Badge>
            <Badge>{tour.boardType}</Badge>
            <Badge>{tour.roomType}</Badge>
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold text-navy">{tour.hotelName}</h1>
          <p className="mt-3 text-lg text-slate-600">
            {tour.country}, {tour.city}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="card-surface p-5">
              <p className="text-sm text-slate-500">Tarixlər</p>
              <p className="mt-2 font-semibold text-navy">
                {formatDate(tour.startDate)} - {formatDate(tour.endDate)}
              </p>
            </div>
            <div className="card-surface p-5">
              <p className="text-sm text-slate-500">Uçuş məlumatları</p>
              <p className="mt-2 font-semibold text-navy">
                {tour.airline} • {tour.departureAirport} - {tour.arrivalAirport}
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {tour.gallery.map((image) => (
              <div key={image} className="relative h-56 overflow-hidden rounded-[28px]">
                <Image alt={tour.title} className="object-cover" fill src={image} />
              </div>
            ))}
          </div>
          <section className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-navy">Müştəri rəyləri</h2>
            <div className="mt-5 space-y-4">
              {reviews.length ? (
                reviews.map((review) => (
                  <div key={review.id} className="rounded-lg bg-slate-50 p-4">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <p className="font-semibold text-navy">{review.author.name}</p>
                      <RatingStars rating={review.rating} />
                    </div>
                    <p className="text-sm leading-7 text-slate-600">{review.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">Bu tur üçün hələ təsdiqlənmiş rəy yoxdur.</p>
              )}
            </div>
          </section>
        </div>
        <aside className="space-y-6">
          <div className="card-surface p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Qiymət</p>
            <p className="mt-3 font-display text-4xl font-bold text-navy">
              {formatCurrency(tour.price, tour.currency)}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">{tour.description}</p>
          </div>
          <BookingForm endpoint="/api/bookings" entityId={tour.id} submitLabel="Bron et" />
          <div className="card-surface p-6">
            <p className="font-semibold text-navy">Ödəniş inteqrasiyası</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Bu blok gələcəkdə online payment gateway inteqrasiyası üçün placeholder olaraq saxlanılıb.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
