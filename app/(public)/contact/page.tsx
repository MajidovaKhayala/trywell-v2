import Link from "next/link";
import { Globe, Instagram, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { siteSettings } from "@/lib/data/site-settings";

export default function ContactPage() {
  return (
    <main className="container-shell section-space">
      <div className="grid gap-10 xl:grid-cols-[1.02fr_0.98fr]">
        <div className="space-y-6">
          <div className="card-surface p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-600">Əlaqə məlumatları</p>
            <h1 className="mt-4 font-display text-4xl font-bold text-navy">Trywell.az ilə əlaqə saxlayın</h1>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Səyahət planlaması, qrup turları, viza və fərdi sorğular üçün komandamız sizinlə sürətli şəkildə əlaqə saxlayır.
            </p>
          </div>

          <div className="card-surface p-8">
            <div className="flex items-center gap-3 text-navy">
              <Phone className="h-6 w-6 text-[#ff8f1f]" />
              <h2 className="font-display text-3xl font-semibold">Phone Numbers</h2>
            </div>
            <div className="mt-6 space-y-4 text-lg text-slate-700">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Mobile</span>
                <span className="font-semibold text-navy">{siteSettings.supportPhone}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Office</span>
                <span className="font-semibold text-navy">{siteSettings.officePhone}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Email</span>
                <span className="font-semibold text-navy">{siteSettings.supportEmail}</span>
              </div>
            </div>
          </div>

          <div className="card-surface p-8">
            <div className="flex items-center gap-3 text-navy">
              <MessageCircle className="h-6 w-6 text-[#ff8f1f]" />
              <h2 className="font-display text-3xl font-semibold">WhatsApp</h2>
            </div>
            <p className="mt-5 text-lg text-slate-700">Get instant support via WhatsApp</p>
            <Link
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#7d69ff] to-[#9275f0] px-5 py-4 text-base font-semibold text-white"
              href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
            >
              <Smartphone className="h-5 w-5" />
              Chat on WhatsApp
            </Link>
          </div>

          <div className="card-surface p-8">
            <div className="flex items-center gap-3 text-navy">
              <Instagram className="h-6 w-6 text-[#ff8f1f]" />
              <h2 className="font-display text-3xl font-semibold">Social Media</h2>
            </div>
            <p className="mt-5 text-lg text-slate-700">Follow us for travel inspiration</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link
                className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 px-4 py-4 text-base font-semibold text-navy"
                href={siteSettings.socialLinks[0].href}
                target="_blank"
              >
                <Instagram className="h-5 w-5" />
                {siteSettings.instagramHandle}
              </Link>
              <Link
                className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 px-4 py-4 text-base font-semibold text-navy"
                href={siteSettings.socialLinks[1].href}
                target="_blank"
              >
                <Globe className="h-5 w-5" />
                trywell.az
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-surface p-8">
            <div className="flex items-center gap-3 text-navy">
              <MapPin className="h-6 w-6 text-[#ff8f1f]" />
              <h2 className="font-display text-3xl font-semibold">Our Office</h2>
            </div>
            <div className="mt-5 space-y-1 text-lg leading-8 text-slate-700">
              {siteSettings.officeAddress.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200">
              <iframe
                className="h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={siteSettings.mapEmbedUrl}
                title="Trywell Office Map"
              />
            </div>
            <p className="mt-6 text-base leading-8 text-slate-600">
              Located in the heart of Baku&apos;s business district, our office is easily accessible by metro, bus, and taxi.
            </p>
          </div>

          <div className="card-surface p-8">
            <h2 className="font-display text-3xl font-semibold text-navy">Mesaj göndərin</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Sorğunuzu yazın, Trywell.az komandası sizinlə ən qısa zamanda əlaqə saxlasın.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
