import { NextResponse } from "next/server";
import { getCommunityPosts } from "@/lib/services/content.service";
import { rateLimit, requireCommunityUser, sanitizeText } from "@/lib/security/community";

export async function GET() {
  const posts = await getCommunityPosts();
  return NextResponse.json({ items: posts });
}

export async function POST(request: Request) {
  const user = requireCommunityUser(request);

  if (!user) {
    return NextResponse.json({ message: "Login tələb olunur" }, { status: 401 });
  }

  if (!rateLimit(`post:${user.id}`)) {
    return NextResponse.json({ message: "Çox tez-tez post göndərirsiniz" }, { status: 429 });
  }

  const payload = await request.json();

  return NextResponse.json(
    {
      post: {
        id: crypto.randomUUID(),
        slug: sanitizeText(payload.title).toLowerCase().replace(/\s+/g, "-"),
        title: sanitizeText(payload.title),
        content: sanitizeText(payload.content),
        country: sanitizeText(payload.country),
        city: sanitizeText(payload.city),
        category: sanitizeText(payload.category),
        travelDate: sanitizeText(payload.travelDate),
        usedService: sanitizeText(payload.usedService),
        rating: Math.min(5, Math.max(1, Number(payload.rating ?? 5))),
        images: payload.imageUrl
          ? [{ id: crypto.randomUUID(), url: sanitizeText(payload.imageUrl), alt: sanitizeText(payload.title) }]
          : [],
        status: "pending",
        author: user
      }
    },
    { status: 201 }
  );
}
