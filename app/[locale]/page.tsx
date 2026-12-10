import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarCheck, CarFront,
  HeartHandshake, KeyRound, MapPin, MessageCircle, Plane, Sparkles,
} from "lucide-react";
import { CarCard } from "@/components/car-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";
import { toPublicCar } from "@/lib/public-catalog";
import { businessJsonLd, pageMetadata } from "@/lib/seo";
import { getSiteCopy, reservationHref, WHATSAPP_URL } from "@/lib/site";
import { readStore } from "@/lib/store";

// Unmatched asset URLs can reach this page with an invalid locale and return a 404.
export const instant = false;

const HERO_IMAGE = "/cars/executive-hero.webp";
const SERVICE_ICONS = [Plane, BriefcaseBusiness, Sparkles];
const PACKAGE_ICONS = { regular: KeyRound, premium: CarFront, vip: HeartHandshake };

export async function generateMetadata(props: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await props.params;
  if (!hasLocale(locale)) notFound();
  const { meta } = getDictionary(locale);
  return pageMetadata({ locale, path: "", ...meta, image: HERO_IMAGE, absoluteTitle: true });
}

export default async function HomePage(props: PageProps<"/[locale]">) {
  const { locale } = await props.params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);

  return (
    <>
      <JsonLd data={businessJsonLd()} />

      <section className="executive-hero" aria-labelledby="hero-title">
        <Image src={HERO_IMAGE} fill sizes="100vw" preload alt="" className="executive-hero-image" />
        <div className="container-site executive-hero-content">
          {/* <p className="site-kicker hero-kicker">{copy.brandLine}</p> */}
          <h1 id="hero-title">{copy.hero.title}<em>{copy.hero.accent}</em></h1>
          <p className="executive-hero-description">{copy.hero.description}</p>
          <div className="hero-actions">
            <Link href={reservationHref(locale)} className="site-button site-button-gold">
              <CalendarCheck size={18} aria-hidden />{copy.reserve}<ArrowUpRight size={16} aria-hidden />
            </Link>
            <a href="#armada" className="site-button site-button-outline">
              {copy.hero.fleet}<ArrowDown size={16} aria-hidden />
            </a>
          </div>
          <div className="hero-location"><MapPin size={15} aria-hidden />{copy.area}</div>
        </div>
      </section>

      <section aria-label={copy.serviceLabel} className="home-services">
        <div className="container-site">
          <ul className="service-grid">
            {copy.services.map((service, index) => {
              const Icon = SERVICE_ICONS[index];
              return (
                <li key={service.id}>
                  <Link href={reservationHref(locale, { service: service.id })} className="service-link">
                    <span className="service-icon"><Icon size={21} strokeWidth={1.65} aria-hidden /></span>
                    <span>
                      <strong>{service.title}</strong>
                      <small>{service.description}</small>
                    </span>
                    <ArrowUpRight className="service-arrow" size={17} aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Suspense fallback={<div className="home-section container-site" role="status">{copy.loading}</div>}>
        <HomeCatalog locale={locale} />
      </Suspense>

      <section className="home-section">
        <div className="container-site home-faq">
          <div className="site-section-heading">
            <div>
              <p className="site-kicker">{dict.packageDetail.faq.label}</p>
              <h2>{copy.faq}</h2>
            </div>
          </div>
          <FaqAccordion items={dict.packageDetail.faq.items} />
        </div>
      </section>

      <section className="reservation-band">
        <div className="container-site">
          <div>
            <h2>{copy.cta.title}</h2>
            <p>{copy.cta.description}</p>
          </div>
          <div className="hero-actions">
            <Link href={reservationHref(locale)} className="site-button site-button-gold">
              {copy.reserve}<ArrowUpRight size={17} aria-hidden />
            </Link>
            <a href={WHATSAPP_URL} className="site-button site-button-outline" target="_blank" rel="noreferrer">
              <MessageCircle size={17} aria-hidden />WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

async function HomeCatalog({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);
  const { cars, packages } = await readStore();
  const featured = [...new Set([
    ...["Luxury", "SUV", "MPV"].map((category) => (
      cars.find((car) => car.category === category && car.packages.includes("vip"))
      ?? cars.find((car) => car.category === category)
    )).filter((car) => car !== undefined),
    ...cars,
  ])].slice(0, 3);

  return (
    <>
      {featured.length > 0 && (
        <section id="armada" className="home-section home-fleet">
          <div className="container-site">
            <div className="site-section-heading">
              <div>
                <p className="site-kicker">{copy.fleet.label}</p>
                <h2>{copy.fleet.title}</h2>
                <p>{copy.fleet.description}</p>
              </div>
              <Link href={`/${locale}/cars`} className="site-button site-button-border">
                {copy.fleet.all}<ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>
            <div className="fleet-grid">
              {featured.map((car) => <CarCard key={car.slug} car={toPublicCar(car)} locale={locale} common={dict.common} />)}
            </div>
          </div>
        </section>
      )}

      {packages.length > 0 && (
        <section className="home-section home-packages">
          <div className="container-site">
            <div className="site-section-heading">
              <div>
                <p className="site-kicker">{dict.packages.label}</p>
                <h2>{copy.packages.title}</h2>
              </div>
              <Link href={`/${locale}/package`} className="site-button site-button-border">
                {copy.packages.all}<ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>
            <div className="home-package-grid">
              {packages.map((pkg) => {
                const key = pkg.slug as keyof typeof PACKAGE_ICONS;
                const Icon = PACKAGE_ICONS[key] ?? CarFront;
                const content = dict.packageContent[key] ?? dict.packageContent.regular;
                return (
                  <Link key={pkg.slug} href={`/${locale}/package/${pkg.slug}`} className="home-package-card">
                    <span className="service-icon"><Icon size={22} strokeWidth={1.65} aria-hidden /></span>
                    <h3>{pkg.name}</h3>
                    <p>{content.tagline}</p>
                    <ArrowRight size={20} aria-hidden className="package-arrow" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

    </>
  );
}
