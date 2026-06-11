import { NextResponse } from "next/server";
import { getReviews } from "@/lib/services/content.service";
import { rateLimit, requireCommunityUser, sanitizeText } from "@/lib/security/community";

export async function GET() {
  const reviews = await getReviews();
  return NextResponse.json({ items: reviews });
}

export async function POST(request: Request) {
  const user = requireCommunityUser(request);

  if (!user) {
    return NextResponse.json({ message: "Login tələb olunur" }, { status: 401 });
  }

  if (!rateLimit(`review:${user.id}`)) {
    return NextResponse.json({ message: "Çox tez-tez rəy göndərirsiniz" }, { status: 429 });
  }

  const payload = await request.json();

  return NextResponse.json(
    {
      review: {
        id: crypto.randomUUID(),
        targetType: sanitizeText(payload.targetType),
        targetId: payload.targetId ? sanitizeText(payload.targetId) : undefined,
        targetName: sanitizeText(payload.targetName),
        rating: Math.min(5, Math.max(1, Number(payload.rating ?? 5))),
        text: sanitizeText(payload.text),
        images: payload.imageUrl
          ? [{ id: crypto.randomUUID(), url: sanitizeText(payload.imageUrl), alt: sanitizeText(payload.targetName) }]
          : [],
        status: "pending",
        author: user
      }
    },
    { status: 201 }
  );
}
