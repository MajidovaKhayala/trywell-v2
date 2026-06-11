import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();
  return NextResponse.json(
    {
      success: true,
      message: "Sorğunuz qəbul edildi",
      payload
    },
    { status: 201 }
  );
}
