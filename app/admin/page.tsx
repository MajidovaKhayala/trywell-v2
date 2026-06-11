import Link from "next/link";

const adminCards = [
  { href: "/admin/bookings", title: "Bron sorğuları", desc: "Tur və qrup tur bronları" },
  { href: "/admin/group-tours", title: "Qrup turları", desc: "CRUD və yerlərin idarəsi" },
  { href: "/admin/visa-services", title: "Viza xidmətləri", desc: "Ölkələr və sənədlər" },
  { href: "/admin/blog", title: "Blog", desc: "Kateqoriyalar və postlar" },
  { href: "/admin/community", title: "Community", desc: "Moderasiya və təsdiq" },
  { href: "/admin/users", title: "İstifadəçilər", desc: "Rol və hesablar" },
  { href: "/admin/settings", title: "Sayt parametrləri", desc: "Operator və ümumi settings" }
];

export default function AdminDashboardPage() {
  return (
    <main className="container-shell section-space">
      <h1 className="font-display text-5xl font-bold text-navy">Admin panel</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {adminCards.map((card) => (
          <Link key={card.href} className="card-surface p-6" href={card.href}>
            <h2 className="font-display text-2xl font-semibold text-navy">{card.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{card.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
