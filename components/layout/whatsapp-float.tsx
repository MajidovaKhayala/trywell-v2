import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteSettings } from "@/lib/data/site-settings";

export function WhatsAppFloat() {
  return (
    <Link
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-soft"
      href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, "")}`}
      target="_blank"
    >
      <MessageCircle className="h-4 w-4" />
      WhatsApp
    </Link>
  );
}
