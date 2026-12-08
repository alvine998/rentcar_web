import type { Car } from "@/lib/data";
import type { StoredPackage } from "@/lib/store";

export type PublicCar = Omit<Car, "pricePerDay">;
export type PublicPackage = Omit<StoredPackage, "priceFrom">;

export function toPublicCar({
  slug, name, brand, category, transmission, seats, fuel, year, image, popular, packages,
}: Car): PublicCar {
  return { slug, name, brand, category, transmission, seats, fuel, year, image, popular, packages };
}

export function toPublicPackage({ slug, name, includes }: StoredPackage): PublicPackage {
  return { slug, name, includes };
}
