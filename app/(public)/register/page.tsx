import { CheckCircle2, UserRound } from "lucide-react";
import { RegisterForm } from "@/components/forms/register-form";

export default function RegisterPage() {
  return (
    <main className="container-shell section-space">
      <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="card-surface bg-hero-gradient p-8 text-white">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-200">Qeydiyyat</p>
          <h1 className="mt-4 font-display text-5xl font-bold">Trywell.az üzvlüyü</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
            Community bölməsində paylaşım etmək, kampaniyaları izləmək və fərdi təkliflər almaq üçün qısa qeydiyyat formunu doldurun.
          </p>
          <div className="mt-8 space-y-4">
            {[
              "Ad Soyad",
              "Doğum tarixi",
              "Email",
              "Mobil nömrə"
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur"
              >
                <CheckCircle2 className="h-5 w-5 text-brand-200" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface p-8">
          <div className="mb-6 flex items-center gap-3 text-navy">
            <UserRound className="h-7 w-7 text-brand-500" />
            <div>
              <h2 className="font-display text-3xl font-semibold">Qeydiyyat formu</h2>
              <p className="mt-1 text-sm text-slate-500">
                Sadə onboarding formu, sonradan login və community access üçün genişlənə bilər.
              </p>
            </div>
          </div>
          <RegisterForm />
        </div>
      </div>
    </main>
  );
}
