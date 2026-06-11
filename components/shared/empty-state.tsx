import { Button } from "@/components/shared/button";

export function EmptyState({
  title,
  description,
  ctaLabel,
  ctaHref
}: {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="card-surface p-8 text-center">
      <h3 className="font-display text-2xl font-semibold text-navy">{title}</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{description}</p>
      {ctaLabel && ctaHref ? (
        <div className="mt-6">
          <Button href={ctaHref}>{ctaLabel}</Button>
        </div>
      ) : null}
    </div>
  );
}
