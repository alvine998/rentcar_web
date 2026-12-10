import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/i18n";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nusarentcar.id";
export const SITE_NAME = "ANWA TRANS";

const OG_LOCALES: Record<Locale, string> = {
  id: "id_ID",
  en: "en_US",
  zh: "zh_CN",
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/cars/xpander.jpg",
  absoluteTitle = false,
  keywords,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  absoluteTitle?: boolean;
  keywords?: string[];
}): Metadata {
  return {
    applicationName: SITE_NAME,
    category: "Car Rental",
    keywords: keywords ?? getDictionary(locale).meta.keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        id: `/id${path}`,
        en: `/en${path}`,
        zh: `/zh${path}`,
        "x-default": `/id${path}`,
      },
    },
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      url: `/${locale}${path}`,
      locale: OG_LOCALES[locale],
      type: "website",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: title }],
    },
  };
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/cars/xpander.jpg`,
    telephone: "+62-21-7208-8456",
    email: "halo@nusarentcar.id",
      address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Papanggo 2D No. 12",
      addressLocality: "Tanjung Priok",
      addressRegion: "Jakarta Utara",
      addressCountry: "ID",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "21:00",
    },
    areaServed: "Jakarta",
  };
}
