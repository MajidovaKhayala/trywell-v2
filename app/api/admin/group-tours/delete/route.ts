import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { deleteStoredGroupTour } from "@/lib/data/group-tour-store";

export async function POST(request: NextRequest) {
  const formData = (await request.formData()) as unknown as globalThis.FormData;
  await deleteStoredGroupTour(String(formData.get("id") ?? ""));
  revalidatePath("/admin/group-tours");
  revalidatePath("/group-tours");

  return NextResponse.redirect(new URL("/admin/group-tours?deleted=1", request.url), 303);
}
