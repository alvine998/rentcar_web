import Link from "next/link";
import { Route } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

export function SiteBrand({ locale, tagline }: { locale: Locale; tagline: string }) {
  return (
    <Link href={`/${locale}`} className="site-brand">
      <span className="site-brand-mark"><Route size={22} aria-hidden /></span>
      <span>
        <strong>ANWA TRANS</strong>
        <small>{tagline}</small>
      </span>
    </Link>
  );
}
