import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createStoredGroupTour } from "@/lib/data/group-tour-store";

export async function POST(request: NextRequest) {
  const formData = (await request.formData()) as unknown as globalThis.FormData;
  await createStoredGroupTour(formData);
  revalidatePath("/admin/group-tours");
  revalidatePath("/group-tours");

  return NextResponse.redirect(new URL("/admin/group-tours?created=1", request.url), 303);
}
