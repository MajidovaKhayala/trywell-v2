import { NextResponse } from "next/server";
import { getTours } from "@/lib/services/tour.service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tours = await getTours({
    country: searchParams.get("country") ?? undefined,
    city: searchParams.get("city") ?? undefined,
    date: searchParams.get("date") ?? undefined,
    nights: searchParams.get("nights") ? Number(searchParams.get("nights")) : undefined,
    priceMin: searchParams.get("priceMin") ? Number(searchParams.get("priceMin")) : undefined,
    priceMax: searchParams.get("priceMax") ? Number(searchParams.get("priceMax")) : undefined,
    operator: (searchParams.get("operator") as "summertour" | "funsun" | "all" | null) ?? undefined
  });

  return NextResponse.json({ items: tours });
}
