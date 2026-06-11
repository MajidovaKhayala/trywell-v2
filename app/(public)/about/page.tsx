import { siteSettings } from "@/lib/data/site-settings";

export default function AboutPage() {
  return (
    <main className="container-shell section-space">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card-surface p-8">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-600">Haqqımızda</p>
          <h1 className="mt-4 font-display text-5xl font-bold text-navy">Trywell.az</h1>
          <p className="mt-6 text-base leading-8 text-slate-600">
            Trywell.az outgoing turizm, viza, aviabilet və community təcrübəsini vahid premium platformada birləşdirən müasir agentlik modelidir.
          </p>
        </div>

        <div className="card-surface p-8">
          <h2 className="font-display text-2xl font-semibold text-navy">Missiya və vizyon</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Missiyamız sürətli və etibarlı səyahət planlaması təqdim etmək, vizyonumuz isə regionda data-driven outgoing turizm platformasına çevrilməkdir.
          </p>
          <div className="mt-8 space-y-3 text-sm text-slate-600">
            <p>Telefon: {siteSettings.supportPhone}</p>
            <p>Ofis: {siteSettings.officePhone}</p>
            <p>Email: {siteSettings.supportEmail}</p>
            <p>Instagram: {siteSettings.instagramHandle}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
