import Image from "next/image";
import { ArrowUpRight, Cog, Fuel, Users } from "lucide-react";
import type { PublicCar } from "@/lib/public-catalog";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/en";
import { getSiteCopy, WHATSAPP_URL } from "@/lib/site";

export function CarCard({
  car, locale, common, packageSlug, eager = false,
}: {
  car: PublicCar;
  locale: Locale;
  common: Dictionary["common"];
  packageSlug?: string;
  eager?: boolean;
}) {
  const name = `${car.brand} ${car.name}`;
  const transmission = car.transmission === "Manual" ? common.manual : common.automatic;
  const fuel = car.fuel === "Petrol" ? common.petrol : car.fuel === "Hybrid" ? common.hybrid : common.electric;
  const label = getSiteCopy(locale).availability;
  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(`Halo, saya ingin memesan ${name}${packageSlug ? ` (paket: ${packageSlug})` : ""}.`)}`;

  return (
    <article className="fleet-card">
      <div className="fleet-card-image">
        <Image
          src={car.image}
          alt={name}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1200px) 370px, (min-width: 1024px) 31vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover"
        />
        <span className="fleet-category">{common.categories[car.category]}</span>
      </div>
      <div className="fleet-card-body">
        <h3>{name}</h3>
        <ul className="fleet-specs">
          <li><Users size={15} aria-hidden />{car.seats} {common.seats}</li>
          <li><Cog size={15} aria-hidden />{transmission}</li>
          <li><Fuel size={15} aria-hidden />{fuel}</li>
        </ul>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label={`${label} · ${name}`}
          className="fleet-card-link"
        >
          {label} <ArrowUpRight size={17} aria-hidden />
        </a>
      </div>
    </article>
  );
}
