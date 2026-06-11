import { NextResponse } from "next/server";
import { getCommunityReports } from "@/lib/services/content.service";
import { rateLimit, requireCommunityUser, sanitizeText } from "@/lib/security/community";

export async function GET() {
  const reports = await getCommunityReports();
  return NextResponse.json({ items: reports });
}

export async function POST(request: Request) {
  const user = requireCommunityUser(request);

  if (!user) {
    return NextResponse.json({ message: "Login tələb olunur" }, { status: 401 });
  }

  if (!rateLimit(`report:${user.id}`, 4)) {
    return NextResponse.json({ message: "Çox tez-tez report göndərirsiniz" }, { status: 429 });
  }

  const payload = await request.json();

  return NextResponse.json(
    {
      report: {
        id: crypto.randomUUID(),
        reason: sanitizeText(payload.reason),
        details: sanitizeText(payload.details),
        targetType: sanitizeText(payload.targetType),
        targetId: sanitizeText(payload.targetId),
        status: "open",
        reporter: user,
        createdAt: new Date().toISOString()
      }
    },
    { status: 201 }
  );
}
