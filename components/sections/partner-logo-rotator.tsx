"use client";

import Image from "next/image";
import { useState } from "react";

const partners = [
  { name: "Summertour", domain: "summertour.com" },
  { name: "Funsun", domain: "funsun.com" },
  { name: "Kompass", domain: "kompass.com" },
  { name: "Pasha Travel", domain: "pashatravel.az" },
  { name: "Kazunion", domain: "kazunion.com" },
  { name: "RustarOnline", domain: "rustaronline.com" },
  { name: "RateHawk", domain: "ratehawk.com" },
  { name: "TBO Holidays", domain: "tboholidays.com" },
  { name: "Hotelston", domain: "hotelston.com" },
  { name: "Rezlive", domain: "rezlive.com" },
  { name: "Asistour", domain: "asistour.com" },
  { name: "Kilit Global", domain: "kilitglobal.com" },
  { name: "Florian", domain: "floriantravel.com" },
  { name: "AZAL", domain: "azal.az" },
  { name: "Turkish Airlines", domain: "turkishairlines.com" },
  { name: "Qatar Airways", domain: "qatarairways.com" },
  { name: "Etihad Airways", domain: "etihad.com" },
  { name: "LOT Polish Airlines", domain: "lot.com" },
  { name: "Lufthansa", domain: "lufthansa.com" },
  { name: "British Airways", domain: "britishairways.com" },
  { name: "Aeroflot", domain: "aeroflot.ru" },
  { name: "Utair", domain: "utair.ru" }
];

function logoUrl(domain: string, source: "logo" | "favicon") {
  if (source === "favicon") {
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  }

  return `https://logo.clearbit.com/${domain}`;
}

function PartnerLogo({ partner }: { partner: (typeof partners)[number] }) {
  const [source, setSource] = useState<"logo" | "favicon">("logo");
  const [hidden, setHidden] = useState(false);

  return (
    <div className="group relative flex h-8 w-14 shrink-0 items-center justify-center sm:w-16">
      {hidden ? (
        <span className="h-5 w-5 rounded-full bg-gradient-to-br from-brand-500 to-orange-400" aria-hidden="true" />
      ) : (
        <Image
          alt={`${partner.name} logo`}
          className="max-h-7 max-w-[54px] object-contain drop-shadow-[0_5px_12px_rgba(8,26,56,0.25)] transition-transform duration-300 group-hover:scale-110 sm:max-w-[62px]"
          height={32}
          onError={() => {
            if (source === "logo") {
              setSource("favicon");
              return;
            }

            setHidden(true);
          }}
          src={logoUrl(partner.domain, source)}
          unoptimized
          width={80}
        />
      )}
      <span className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {partner.name}
      </span>
    </div>
  );
}

export function PartnerLogoRotator() {
  const scrollingPartners = [...partners, ...partners];

  return (
    <section
      aria-label="Trywell partnyor loqolari"
      className="relative mx-auto mt-2 max-w-[1000px] overflow-visible px-7"
    >
      <div className="relative h-9 overflow-hidden rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#123a76] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0d62b2] to-transparent" />
        <div className="flex h-full w-max items-center gap-2 animate-partner-logo-scroll px-4">
          {scrollingPartners.map((partner, index) => (
            <PartnerLogo key={`${partner.name}-${index}`} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}
