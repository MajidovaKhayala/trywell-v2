import Link from "next/link";
import { Globe2, Heart, MessageCircle, Sparkles, TrendingUp } from "lucide-react";
import { CommunityActions } from "@/components/community/community-actions";
import { CommunityFeedCard } from "@/components/community/community-feed-card";
import { RatingStars } from "@/components/community/rating-stars";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/empty-state";
import {
  getCommunityPosts,
  getCommunityProfiles,
  getReviews
} from "@/lib/services/content.service";

export default async function CommunityPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [posts, profiles, reviews] = await Promise.all([
    getCommunityPosts(),
    getCommunityProfiles(),
    getReviews()
  ]);

  const country = typeof params.country === "string" ? params.country : undefined;
  const city = typeof params.city === "string" ? params.city : undefined;
  const category = typeof params.category === "string" ? params.category : undefined;

  const filteredPosts = posts.filter((post) => {
    const matchesCountry = !country || post.country === country;
    const matchesCity = !city || post.city === city;
    const matchesCategory = !category || post.category === category;
    return matchesCountry && matchesCity && matchesCategory;
  });

  const topPosts = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 3);
  const latestPosts = [...posts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
  const popularCountries = Array.from(new Set(posts.map((post) => post.country)));
  const categories = Array.from(new Set(posts.map((post) => post.category)));
  const cities = Array.from(new Set(posts.map((post) => post.city)));

  return (
    <main className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="container-shell py-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">
                Trywell Community
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold text-navy">
                Səyahət təcrübələri, rəylər və real postlar
              </h1>
            </div>
            <CommunityActions />
          </div>

          <form action="/community" className="mt-8 grid gap-3 md:grid-cols-4">
            <select className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm" name="country" defaultValue={country ?? ""}>
              <option value="">Ölkə</option>
              {popularCountries.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm" name="city" defaultValue={city ?? ""}>
              <option value="">Şəhər</option>
              {cities.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm" name="category" defaultValue={category ?? ""}>
              <option value="">Kateqoriya</option>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <button className="rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white" type="submit">
              Filterlə
            </button>
          </form>
        </div>
      </section>

      <section className="container-shell grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {filteredPosts.length ? (
            filteredPosts.map((post) => <CommunityFeedCard key={post.id} post={post} />)
          ) : (
            <EmptyState
              title="Bu filterlərə uyğun post yoxdur"
              description="Ölkə, şəhər və ya kateqoriya filterlərini dəyişərək yenidən baxın."
              ctaHref="/community"
              ctaLabel="Filterləri sıfırla"
            />
          )}
        </div>

        <aside className="space-y-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-semibold text-navy">Ən çox bəyənilənlər</h2>
            </div>
            <div className="space-y-4">
              {topPosts.map((post) => (
                <Link key={post.id} className="block rounded-lg border border-slate-100 p-3 hover:bg-slate-50" href={`/community/${post.slug}`}>
                  <p className="font-semibold text-navy">{post.title}</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm text-slate-500">
                    <Heart className="h-4 w-4 text-rose-500" />
                    {post.likes} bəyənmə
                  </p>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-semibold text-navy">Son paylaşımlar</h2>
            </div>
            <div className="space-y-3">
              {latestPosts.map((post) => (
                <Link key={post.id} className="block text-sm font-medium text-slate-700 hover:text-brand-700" href={`/community/${post.slug}`}>
                  {post.title}
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Globe2 className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-semibold text-navy">Populyar ölkələr</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {popularCountries.map((item) => (
                <Link key={item} href={`/community?country=${encodeURIComponent(item)}`}>
                  <Badge>{item}</Badge>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-600" />
              <h2 className="font-display text-xl font-semibold text-navy">Trywell müştəri təcrübələri</h2>
            </div>
            <div className="space-y-4">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="rounded-lg bg-slate-50 p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="font-semibold text-navy">{review.targetName}</p>
                    <RatingStars rating={review.rating} />
                  </div>
                  <p className="text-sm leading-6 text-slate-600">{review.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-navy">Aktiv profillər</h2>
            <div className="mt-4 space-y-3">
              {profiles.map((profile) => (
                <Link key={profile.id} className="block text-sm font-medium text-slate-700 hover:text-brand-700" href={`/community/profile/${profile.slug}`}>
                  {profile.firstName} {profile.lastName}
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}
