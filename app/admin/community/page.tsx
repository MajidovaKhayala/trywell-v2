import { ShieldCheck, ShieldAlert } from "lucide-react";
import { getCommunityPosts, getCommunityReports, getReviews } from "@/lib/services/content.service";

export default async function AdminCommunityPage() {
  const [posts, reviews, reports] = await Promise.all([
    getCommunityPosts(),
    getReviews(),
    getCommunityReports()
  ]);

  return (
    <main className="container-shell section-space">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">
          Admin moderasiya
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy">
          Community postları, rəylər və report-lar
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Public postlar</p>
          <p className="mt-2 font-display text-4xl font-bold text-navy">{posts.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Təsdiqli rəylər</p>
          <p className="mt-2 font-display text-4xl font-bold text-navy">{reviews.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Açıq report</p>
          <p className="mt-2 font-display text-4xl font-bold text-navy">{reports.length}</p>
        </div>
      </div>

      <section className="mt-8 rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy">
            <ShieldCheck className="h-5 w-5 text-brand-600" />
            Post moderasiyası
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {posts.map((post) => (
            <div key={post.id} className="grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-semibold text-navy">{post.title}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {post.author.name} • {post.country}, {post.city} • {post.status}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700" type="button">
                  Təsdiqlə
                </button>
                <button className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700" type="button">
                  Redaktə et
                </button>
                <button className="rounded-lg bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700" type="button">
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy">
            <ShieldAlert className="h-5 w-5 text-rose-600" />
            Report-lar
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {reports.map((report) => (
            <div key={report.id} className="grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-semibold text-navy">{report.reason}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {report.targetType} #{report.targetId} • {report.reporter.name} • {report.status}
                </p>
                {report.details ? <p className="mt-2 text-sm text-slate-600">{report.details}</p> : null}
              </div>
              <button className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white" type="button">
                Baxıldı kimi işarələ
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
