import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import "../globals.css";
import "./site.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { getDictionary, hasLocale, locales, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { readStore } from "@/lib/store";

export const instant = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(
  props: LayoutProps<"/[locale]">,
): Promise<Metadata> {
  const { locale } = await props.params;
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.title,
      template: "%s — ANWA TRANS",
    },
    description: dict.meta.description,
    alternates: {
      languages: {
        id: "/id",
        en: "/en",
        zh: "/zh",
        "x-default": "/id",
      },
    },
    openGraph: {
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: "/cars/executive-hero.webp", alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/cars/executive-hero.webp"],
    },
  };
}

export default async function RootLayout(props: LayoutProps<"/[locale]">) {
  const { locale } = await props.params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="public-site flex min-h-full flex-col bg-paper text-ink">
        <Suspense fallback={<div className="h-24 border-b border-line" />}>
          <SiteHeader locale={locale} nav={dict.nav} />
        </Suspense>
        <main id="main-content" className="flex-1">
          <Suspense>{props.children}</Suspense>
        </main>
        <Suspense fallback={<SiteFooter locale={locale} footer={dict.footer} nav={dict.nav} packageItems={[]} />}>
          <FooterWithPackages locale={locale} />
        </Suspense>
        <WhatsAppFloat locale={locale} />
      </body>
    </html>
  );
}

async function FooterWithPackages({ locale }: { locale: Locale }) {
  const { packages } = await readStore();
  const { footer, nav } = getDictionary(locale);
  return <SiteFooter locale={locale} footer={footer} nav={nav} packageItems={packages.map(({ slug, name }) => ({ slug, name }))} />;
}
