import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { Car } from "@/lib/data";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const patch = (await request.json()) as Partial<Car>;
  const store = await readStore();
  const index = store.cars.findIndex((car) => car.slug === slug);
  if (index === -1) return NextResponse.json({ error: "Car not found." }, { status: 404 });

  const cars = [...store.cars];
  cars[index] = { ...cars[index], ...patch, slug };
  await writeStore({ ...store, cars }, "cars");
  return NextResponse.json(cars[index]);
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const store = await readStore();
  if (!store.cars.some((car) => car.slug === slug)) {
    return NextResponse.json({ error: "Car not found." }, { status: 404 });
  }
  await writeStore({ ...store, cars: store.cars.filter((car) => car.slug !== slug) }, "cars");
  return NextResponse.json({ success: true });
}
