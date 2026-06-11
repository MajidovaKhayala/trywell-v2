const requestLog = new Map<string, number[]>();

export function sanitizeText(value: unknown) {
  return String(value ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 2000);
}

export function requireCommunityUser(request: Request) {
  const userId = request.headers.get("x-trywell-user-id");

  if (!userId) {
    return null;
  }

  return {
    id: userId,
    name: request.headers.get("x-trywell-user-name") ?? "Trywell User"
  };
}

export function rateLimit(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const recent = (requestLog.get(key) ?? []).filter((timestamp) => now - timestamp < windowMs);

  if (recent.length >= limit) {
    return false;
  }

  recent.push(now);
  requestLog.set(key, recent);
  return true;
}
