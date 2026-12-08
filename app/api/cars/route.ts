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
