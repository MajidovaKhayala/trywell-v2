import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-shell section-space">
      <div className="card-surface p-12 text-center">
        <h1 className="font-display text-5xl font-bold text-navy">Səhifə tapılmadı</h1>
        <p className="mt-4 text-sm text-slate-600">Link dəyişmiş və ya səhifə hələ hazır olmaya bilər.</p>
        <Link className="mt-6 inline-flex rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white" href="/">
          Ana səhifəyə qayıt
        </Link>
      </div>
    </main>
  );
}
