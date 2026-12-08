import { NextResponse } from "next/server";
import { readStore, updateBooking } from "@/lib/store";
import type { Booking } from "@/lib/admin-data";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const patch = (await request.json()) as Partial<Booking>;
  const store = await readStore();
  const index = store.bookings.findIndex((booking) => booking.id === id);
  if (index === -1) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  const booking = { ...store.bookings[index], ...patch, id };
  await updateBooking(booking);
  return NextResponse.json(booking);
}
