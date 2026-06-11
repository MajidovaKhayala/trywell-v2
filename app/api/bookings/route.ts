import { NextResponse } from "next/server";
import { sendBookingNotification } from "@/lib/email/notifications";
import { createBooking } from "@/lib/repositories/booking.repository";

export async function POST(request: Request) {
  const payload = await request.json();
  const booking = await createBooking({
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    travelerCount: Number(payload.travelerCount ?? 1),
    notes: payload.notes,
    tourId: payload.tourId
  });

  const notification = await sendBookingNotification(booking);
  return NextResponse.json({ booking, notification, payment: { enabled: false } }, { status: 201 });
}
