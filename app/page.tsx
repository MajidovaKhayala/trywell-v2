import { BlogCard } from "@/components/cards/blog-card";
import { GroupTourCard } from "@/components/cards/group-tour-card";
import { TourCard } from "@/components/cards/tour-card";
import { FlightSearchForm } from "@/components/forms/flight-search-form";
import { HeroSearchTabs } from "@/components/forms/hero-search-tabs";
import { PartnerLogoRotator } from "@/components/sections/partner-logo-rotator";
import { Button } from "@/components/shared/button";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  getBlogPosts,
  getDestinations,
  getFeaturedGroupTours
} from "@/lib/services/content.service";
import { getTours } from "@/lib/services/tour.service";

export default async function HomePage() {
  const [featuredTours, destinations, groupTours, posts] = await Promise.all([
    getTours(),
    getDestinations(),
    getFeaturedGroupTours(),
    getBlogPosts()
  ]);

  return (
    <main>
      <section className="relative overflow-hidden bg-hero-gradient pb-20 pt-16 text-white">
        <div className="grid-overlay absolute inset-0 opacity-20" />

        <div className="container-shell relative">
          <div className="mx-auto max-w-[1220px]">
            <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              Premium outgoing turizm platforması
            </p>

            <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-6xl xl:text-[4.75rem] xl:whitespace-nowrap">
              Dünyanı Trywell ilə kəşf et
            </h1>

            <div className="mt-8 max-w-[1280px]">
              <PartnerLogoRotator />
              <div className="mt-3">
                <HeroSearchTabs />
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Populyar istiqamətlər"
            title="Azərbaycanlı səyahətçilərin ən çox seçdiyi marşrutlar"
            description="Yüksək tələbat görən şəhərlər üçün kurasiya olunmuş təkliflər və operator bazalı paketlər."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {destinations.map((destination) => (
              <div
                key={destination.id}
                className="card-surface min-h-[260px] bg-cover bg-center p-6 text-white"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(8,26,56,0.75), rgba(8,26,56,0.1)), url(${destination.heroImage})`
                }}
              >
                <p className="text-sm uppercase tracking-[0.25em] text-white/75">
                  {destination.country}
                </p>
                <h3 className="mt-20 font-display text-3xl font-bold">{destination.city}</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/80">
                  {destination.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Endirimli turlar"
            title="Ağıllı büdcə ilə premium istirahət"
            description="Operatorlardan çəkilən hazır paketlər arasında endirimli və tez dolan təkliflər."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredTours.slice(0, 3).map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <SectionHeading
              eyebrow="Qrup turları"
              title="Manual idarə olunan, proqramı zəngin səyahətlər"
              description="Admin paneldən əlavə edilən qrup turları ilə planlı, bələdçili və sosial səfərlər."
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {groupTours.map((tour) => (
                <GroupTourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
          <div className="card-surface bg-navy p-8 text-white">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-200">Viza xidməti</p>
            <h3 className="mt-4 font-display text-4xl font-bold">
              Sənədləşməni də bizə həvalə edin
            </h3>
            <p className="mt-4 text-base leading-8 text-white/75">
              Ölkələr üzrə tələb olunan sənədlər, baxılma müddəti və qeyd formu ilə tam viza
              workflow strukturu hazırdır.
            </p>
            <div className="mt-8">
              <Button href="/visa">Viza xidmətlərinə bax</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Aviabilet axtarışı"
            title="Real API üçün hazır service layer ilə uçuş sorğuları"
            description="İlkin mərhələdə UI və nəticə strukturu, sonradan GDS və ya flight aggregator inteqrasiyası üçün genişlənə bilən təbəqə."
          />
          <div className="mt-10">
            <FlightSearchForm />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Blog"
            title="Səyahət qərarını asanlaşdıran son yazılar"
            description="SEO üçün meta title, description və slug dəstəyi ilə kateqoriyalı bloq strukturu."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell">
          <div className="card-surface bg-hero-gradient p-10 text-center text-white">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-200">CTA</p>
            <h2 className="mt-4 font-display text-4xl font-bold">İndi bron et</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/80">
              Hazır turlar, qrup proqramları və fərdi sorğular üçün Trywell komandası ilə birbaşa
              əlaqə saxlayın.
            </p>
            <div className="mt-8">
              <Button href="/contact">Sorğu göndər</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
