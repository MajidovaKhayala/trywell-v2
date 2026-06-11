import { NextResponse } from "next/server";
import { sendGroupTourNotification } from "@/lib/email/notifications";
import { createGroupTourRequest } from "@/lib/repositories/booking.repository";

export async function POST(request: Request) {
  const payload = await request.json();
  const record = await createGroupTourRequest({
    groupTourId: payload.groupTourId,
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    travelerCount: Number(payload.travelerCount ?? 1),
    notes: payload.notes
  });

  const notification = await sendGroupTourNotification(record);
  return NextResponse.json({ request: record, notification }, { status: 201 });
}
