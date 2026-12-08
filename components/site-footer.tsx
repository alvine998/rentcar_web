import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSiteCopy } from "@/lib/site";
import { SiteBrand } from "@/components/site-brand";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/en";

export function SiteFooter({
  locale,
  footer,
  nav,
  packageItems,
}: {
  locale: Locale;
  footer: Dictionary["footer"];
  nav: Dictionary["nav"];
  packageItems: { slug: string; name: string }[];
}) {
  return (
    <footer className="public-footer">
      <div className="container-site py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <SiteBrand locale={locale} tagline={getSiteCopy(locale).brandLine} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {footer.description}
            </p>
          </div>

          <div>
            <p className="label text-accent-strong">{footer.explore}</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: `/${locale}`, label: nav.home },
                { href: `/${locale}/package`, label: nav.package },
                { href: `/${locale}/cars`, label: nav.listCar },
                { href: `/${locale}/about`, label: nav.about },
                { href: `/${locale}/contact`, label: nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted transition-colors hover:text-accent-strong"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-accent-strong">{footer.packages}</p>
            <ul className="mt-4 space-y-2.5">
              {packageItems.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${locale}/package/${p.slug}`}
                    className="text-sm text-muted transition-colors hover:text-accent-strong"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-accent-strong">{footer.contact}</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>
                  {footer.addressLine1}
                  <br />
                  {footer.addressLine2}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href="tel:+622172088456" className="hover:text-accent-strong">
                  {footer.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href="mailto:halo@nusarentcar.id" className="hover:text-accent-strong">
                  {footer.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>{footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 ANWA TRANS. {footer.rights}</p>
          <p>{footer.photoCredit}</p>
        </div>
      </div>
    </footer>
  );
}
