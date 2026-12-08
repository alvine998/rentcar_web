import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { estimateRental } from "@/lib/data";
import { jakartaDate } from "@/lib/site";
import { readStore, insertBooking } from "@/lib/store";
import type { Booking } from "@/lib/admin-data";

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store.bookings);
}

function validDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    && new Date(value).toJSON()?.slice(0, 10) === value;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid reservation request." }, { status: 400 });
  }
  if (body.driver !== true) {
    return NextResponse.json({ error: "All reservations require a driver." }, { status: 400 });
  }
  const text = (key: string) => typeof body[key] === "string" ? body[key].trim() : "";
  const name = text("name");
  const phone = text("phone");
  const pickup = text("pickup");
  const ret = text("ret");
  const location = text("location");
  const notes = text("notes");
  const packageSlug = text("package");

  if (!name || !phone || !location || name.length > 120 || phone.length > 40
    || location.length > 240 || notes.length > 1200
    || !validDate(pickup) || !validDate(ret) || pickup < jakartaDate() || ret < pickup) {
    return NextResponse.json({ error: "Check the contact details and travel dates." }, { status: 400 });
  }

  const store = await readStore();
  const car = store.cars.find((item) => item.slug === text("carSlug"));
  const tier = car?.packages.find((item) => item === packageSlug);
  if (!car || !tier || !store.packages.some((item) => item.slug === tier)) {
    return NextResponse.json({ error: "Choose a vehicle from the selected package." }, { status: 400 });
  }

  const booking: Booking = {
    id: `BK-${randomUUID().slice(0, 12).replace("-", "").toUpperCase()}`,
    name,
    phone,
    car: `${car.brand} ${car.name}`,
    package: tier,
    driver: true,
    pickup,
    ret,
    location,
    notes,
    status: "pending",
    total: estimateRental(car.pricePerDay, pickup, ret).total,
  };
  try {
    await insertBooking(booking);
  } catch {
    return NextResponse.json({ error: "The reservation could not be saved." }, { status: 503 });
  }
  return NextResponse.json({ id: booking.id }, { status: 201 });
}
