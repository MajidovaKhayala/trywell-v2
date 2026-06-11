import { NextResponse } from "next/server";
import { rateLimit, requireCommunityUser, sanitizeText } from "@/lib/security/community";

export async function POST(request: Request) {
  const user = requireCommunityUser(request);

  if (!user) {
    return NextResponse.json({ message: "Login tələb olunur" }, { status: 401 });
  }

  if (!rateLimit(`like:${user.id}`, 20)) {
    return NextResponse.json({ message: "Çox tez-tez like göndərirsiniz" }, { status: 429 });
  }

  const payload = await request.json();

  return NextResponse.json({
    like: {
      id: crypto.randomUUID(),
      postId: sanitizeText(payload.postId),
      userId: user.id,
      createdAt: new Date().toISOString()
    }
  });
}
