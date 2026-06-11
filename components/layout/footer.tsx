import Image from "next/image";
import Link from "next/link";
import { siteSettings } from "@/lib/data/site-settings";

export function Footer() {
  return (
    <footer className="mt-20 bg-navy text-white">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-4">
        <div>
          <Image
            alt="Trywell.az"
            className="h-10 w-auto"
            height={80}
            src="/branding/trywell-footer.png"
            width={311}
          />
          <p className="mt-4 text-sm leading-7 text-white/70">{siteSettings.siteDescription}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-200">Kəşf et</h4>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <Link className="block hover:text-white" href="/tours">Tur paketləri</Link>
            <Link className="block hover:text-white" href="/group-tours">Qrup turları</Link>
            <Link className="block hover:text-white" href="/visa">Viza xidmətləri</Link>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-200">Şirkət</h4>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <Link className="block hover:text-white" href="/about">Haqqımızda</Link>
            <Link className="block hover:text-white" href="/blog">Blog</Link>
            <Link className="block hover:text-white" href="/community">Community</Link>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-200">Əlaqə</h4>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <p>{siteSettings.supportPhone}</p>
            <p>{siteSettings.officePhone}</p>
            <p>{siteSettings.supportEmail}</p>
            <p>{siteSettings.officeAddress.join(", ")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
