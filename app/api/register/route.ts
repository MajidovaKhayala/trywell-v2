import { NextResponse } from "next/server";
import { createRegistration } from "@/lib/repositories/booking.repository";

export async function POST(request: Request) {
  const payload = await request.json();

  const registration = await createRegistration({
    fullName: payload.fullName,
    birthDate: payload.birthDate,
    email: payload.email,
    mobileNumber: payload.mobileNumber
  });

  return NextResponse.json(
    {
      success: true,
      message: "Qeydiyyat qəbul edildi",
      registration
    },
    { status: 201 }
  );
}
