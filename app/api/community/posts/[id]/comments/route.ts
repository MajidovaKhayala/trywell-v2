import { NextResponse } from "next/server";
import { rateLimit, requireCommunityUser, sanitizeText } from "@/lib/security/community";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = requireCommunityUser(request);

  if (!user) {
    return NextResponse.json({ message: "Login tələb olunur" }, { status: 401 });
  }

  if (!rateLimit(`comment:${user.id}`)) {
    return NextResponse.json({ message: "Çox tez-tez comment göndərirsiniz" }, { status: 429 });
  }

  const payload = await request.json();
  const { id } = await params;

  return NextResponse.json(
    {
      comment: {
        id: crypto.randomUUID(),
        postId: id,
        content: sanitizeText(payload.content),
        author: user,
        createdAt: new Date().toISOString(),
        status: "pending"
      }
    },
    { status: 201 }
  );
}
