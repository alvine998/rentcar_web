"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, MapPin, Menu, MessageCircle, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/en";
import { getSiteCopy, reservationHref, WHATSAPP_URL } from "@/lib/site";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SiteBrand } from "@/components/site-brand";

export function SiteHeader({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [mobileRoute, setMobileRoute] = useState<string | null>(null);
  const open = mobileRoute === pathname;
  const t = getSiteCopy(locale);
  const links = [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}/cars`, label: nav.listCar },
    { href: `/${locale}/package`, label: nav.package },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  return (
    <header className="public-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setMobileRoute(null);
        menuButton.current?.focus();
      }
    }}>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <div className="public-utility">
        <div className="container-site public-utility-inner">
          <span><MapPin size={14} aria-hidden />{t.area}</span>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <MessageCircle size={14} aria-hidden /> WhatsApp <span className="utility-phone">+62 856 9192 4995</span>
          </a>
        </div>
      </div>
      <div className="public-nav">
        <div className="container-site public-nav-inner">
          <SiteBrand locale={locale} tagline={t.brandLine} eager />
          <nav id="public-navigation" aria-label={t.navigation} data-open={open} className="public-nav-links">
            {links.map(({ href, label }) => {
              const active = href === pathname || (href !== `/${locale}` && pathname.startsWith(`${href}/`));
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setMobileRoute(null)}>
                  {label}
                </Link>
              );
            })}
            <Link href={reservationHref(locale)} target="_blank" rel="noreferrer" className="site-button site-button-gold mobile-reserve" onClick={() => setMobileRoute(null)}>
              {t.reserve}<ArrowUpRight size={16} aria-hidden />
            </Link>
          </nav>
          <div className="public-nav-actions">
            <LanguageSwitcher locale={locale} />
            <Link href={reservationHref(locale)} target="_blank" rel="noreferrer" className="site-button site-button-dark desktop-reserve">
              {t.reserve}<ArrowUpRight size={16} aria-hidden />
            </Link>
            <button
              ref={menuButton}
              type="button"
              aria-controls="public-navigation"
              aria-expanded={open}
              aria-label={open ? nav.closeMenu : nav.openMenu}
              onClick={() => setMobileRoute(open ? null : pathname)}
              className="public-menu-button"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
