import { NextResponse } from "next/server";
import { sendVisaRequestNotification } from "@/lib/email/notifications";
import { createVisaRequest } from "@/lib/repositories/booking.repository";

export async function POST(request: Request) {
  const payload = await request.json();
  const record = await createVisaRequest({
    visaServiceId: payload.visaServiceId,
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    notes: payload.notes
  });

  const notification = await sendVisaRequestNotification(record);
  return NextResponse.json({ request: record, notification }, { status: 201 });
}
