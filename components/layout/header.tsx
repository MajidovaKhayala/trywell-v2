import Image from "next/image";
import Link from "next/link";
import { Phone, Shield, UserPlus, Users } from "lucide-react";
import { Button } from "@/components/shared/button";

const navItems = [
  { href: "/tours", label: "Turlar" },
  { href: "/group-tours", label: "Qrup turları" },
  { href: "/visa", label: "Viza" },
  { href: "/flights", label: "Aviabilet" },
  { href: "/blog", label: "Blog" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "Haqqımızda" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/80 backdrop-blur-lg">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link className="flex items-center" href="/">
          <Image
            alt="Trywell.az"
            className="h-10 w-auto"
            height={80}
            priority
            src="/branding/trywell-header.png"
            width={311}
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              className="text-sm font-medium text-slate-600 hover:text-brand-600"
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="rounded-full bg-brand-50 px-4 py-2 text-xs font-medium text-brand-700">
            <span className="mr-1 inline-flex align-middle">
              <Shield className="h-3.5 w-3.5" />
            </span>
            Verified operatorlar
          </div>
          <Button href="/register" variant="ghost">
            <UserPlus className="mr-2 h-4 w-4" />
            Qeydiyyat
          </Button>
          <Button href="/contact" variant="secondary">
            <Phone className="mr-2 h-4 w-4" />
            Əlaqə
          </Button>
        </div>

        <Button className="md:hidden" href="/register" variant="secondary">
          <Users className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
