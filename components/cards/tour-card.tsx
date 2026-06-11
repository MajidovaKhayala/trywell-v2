import Image from "next/image";
import { MapPin, MoonStar, PlaneTakeoff, Star } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import type { Tour } from "@/types";

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <article className="card-surface overflow-hidden">
      <div className="relative h-56">
        <Image alt={tour.title} className="object-cover" fill src={tour.heroImage} />
        <div className="absolute left-4 top-4 flex gap-2">
          {tour.discounted ? <Badge>Endirimli</Badge> : null}
          <Badge className="bg-white/90 text-navy">{tour.operator.name}</Badge>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-navy">{tour.title}</h3>
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <MapPin className="h-4 w-4" />
              {tour.country}, {tour.city}
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            {tour.hotelStars}
          </div>
        </div>
        <div className="mt-4 grid gap-2 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <PlaneTakeoff className="h-4 w-4 text-brand-600" />
            {tour.departureAirport} - {tour.arrivalAirport}
          </div>
          <div className="flex items-center gap-2">
            <MoonStar className="h-4 w-4 text-brand-600" />
            {tour.nights} gecə • {formatDate(tour.startDate)}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Başlayan qiymət</p>
            <p className="font-display text-2xl font-bold text-navy">
              {formatCurrency(tour.price, tour.currency)}
            </p>
          </div>
          <Button href={`/tours/${tour.slug}`}>Ətraflı</Button>
        </div>
      </div>
    </article>
  );
}
