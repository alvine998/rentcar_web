"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { PublicCar } from "@/lib/public-catalog";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/en";
import { CarCard } from "@/components/car-card";
import { getSiteCopy } from "@/lib/site";

const FILTERS = ["All", "City", "MPV", "SUV", "Luxury"] as const;

export function CarCatalog({
  locale, common, cars,
}: {
  locale: Locale;
  common: Dictionary["common"];
  cars: PublicCar[];
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [search, setSearch] = useState("");
  const query = search.trim().toLocaleLowerCase();
  const matching = cars.filter((car) => `${car.brand} ${car.name}`.toLocaleLowerCase().includes(query));
  const visible = matching.filter((car) => filter === "All" || car.category === filter);

  return (
    <div>
      <div className="fleet-toolbar">
        <div className="fleet-filters">
          {FILTERS.map((category) => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category === "All" ? common.all : common.categories[category]}
              <span>{" "}{category === "All" ? matching.length : matching.filter((car) => car.category === category).length}</span>
            </button>
          ))}
        </div>
        <label className="fleet-search">
          <Search size={18} aria-hidden />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={getSiteCopy(locale).fleet.search}
            aria-label={getSiteCopy(locale).fleet.search}
          />
        </label>
      </div>
      {visible.length ? (
        <div className="fleet-grid">
          {visible.map((car, index) => <CarCard key={car.slug} car={car} locale={locale} common={common} eager={index === 0} />)}
        </div>
      ) : (
        <p role="status" className="mt-8 rounded-xl border border-line bg-surface p-8 text-center text-muted">{common.emptyCategory}</p>
      )}
    </div>
  );
}
