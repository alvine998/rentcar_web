import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

export function SiteBrand({
  locale,
  tagline,
  eager = false,
}: {
  locale: Locale;
  tagline: string;
  eager?: boolean;
}) {
  return (
    <Link href={`/${locale}`} className="site-brand">
      <span className="site-brand-copy">
        <Image
          src="/brand/anwa-trans-roadway.png"
          alt="ANWA TRANS"
          width={2172}
          height={724}
          sizes="(max-width: 500px) 140px, 176px"
          loading={eager ? "eager" : "lazy"}
          className="site-brand-logo"
        />
        <small>{tagline}</small>
      </span>
    </Link>
  );
}
