/** Limite best-effort de requisições por chave (em memória, janela fixa). */

const buckets = new Map<string, { count: number; start: number }>();

export function rateLimited(
  key: string,
  max: number,
  windowMs = 10 * 60 * 1000,
): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || now - bucket.start > windowMs) {
    buckets.set(key, { count: 1, start: now });
    return false;
  }
  bucket.count += 1;
  if (buckets.size > 5_000) buckets.clear();
  return bucket.count > max;
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip") ?? "0.0.0.0";
}
