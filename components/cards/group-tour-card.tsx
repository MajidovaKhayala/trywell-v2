import Image from "next/image";
import { CalendarRange, Users } from "lucide-react";
import { Button } from "@/components/shared/button";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import type { GroupTour } from "@/types";

export function GroupTourCard({ tour }: { tour: GroupTour }) {
  return (
    <article className="card-surface overflow-hidden">
      <div className="relative h-52">
        <Image alt={tour.title} className="object-cover" fill src={tour.images[0]} />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-navy">{tour.title}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-600">{tour.summary}</p>
        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <CalendarRange className="h-4 w-4 text-brand-600" />
            {formatDate(tour.startDate)} - {formatDate(tour.endDate)}
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-brand-600" />
            {tour.seatCount} yer
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <p className="font-display text-2xl font-bold text-navy">
            {formatCurrency(tour.price, tour.currency)}
          </p>
          <Button href={`/group-tours/${tour.slug}`} variant="secondary">
            Qoşul
          </Button>
        </div>
      </div>
    </article>
  );
}
