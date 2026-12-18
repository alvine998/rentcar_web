import { NextResponse } from "next/server";
import { toPublicCar } from "@/lib/public-catalog";
import { readStore, writeStore } from "@/lib/store";
import type { Car } from "@/lib/data";

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store.cars.map(toPublicCar));
}

export async function POST(request: Request) {
  const car = (await request.json()) as Car;
  if (!car?.slug || !car.brand || !car.name) {
    return NextResponse.json({ error: "slug, brand and name are required." }, { status: 400 });
  }

  const store = await readStore();
  if (store.cars.some((item) => item.slug === car.slug)) {
    return NextResponse.json({ error: "A car with this slug already exists." }, { status: 409 });
  }
  await writeStore({ ...store, cars: [car, ...store.cars] }, "cars");
  return NextResponse.json(car, { status: 201 });
}

export async function PATCH(request: Request) {
  const body = (await request.json()) as { slugs?: unknown };
  if (!Array.isArray(body?.slugs) || body.slugs.some((s) => typeof s !== "string")) {
    return NextResponse.json({ error: "slugs array is required." }, { status: 400 });
  }

  const store = await readStore();
  const bySlug = new Map(store.cars.map((car) => [car.slug, car]));
  const seen = new Set<string>();
  const reordered: Car[] = [];

  for (const slug of body.slugs) {
    const car = bySlug.get(slug);
    if (car && !seen.has(slug)) {
      reordered.push(car);
      seen.add(slug);
    }
  }
  for (const car of store.cars) {
    if (!seen.has(car.slug)) {
      reordered.push(car);
    }
  }

  await writeStore({ ...store, cars: reordered }, "cars");
  return NextResponse.json(reordered);
}
