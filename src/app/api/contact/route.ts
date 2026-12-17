import { email as recipient } from "@/data";
import { validate } from "@/message";
const reply = (message: string, status: number) =>
  Response.json({ message }, { status });
const attempts = new Map<string, { count: number; until: number }>();
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    origin &&
    origin !== new URL(request.url).origin &&
    origin !== process.env.SITE_URL
  )
    return reply("Please submit from the portfolio contact page.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply("Expected JSON.", 415);
  if (Number(request.headers.get("content-length")) > 20000)
    return reply("Message too large.", 413);
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object" || data.website)
    return reply("Please check your submission.", 400);
  const fields = validate(data);
  if (fields.error) return reply(fields.error, 400);
  const key = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM;
  if (!key || !from)
    return reply(
      "Direct delivery is unavailable. Open an email draft below to send your message.",
      503,
    );
  const ip =
      request.headers.get("x-real-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      "local",
    now = Date.now();
  for (const [id, item] of attempts) if (item.until <= now) attempts.delete(id);
  const item = attempts.get(ip) || { count: 0, until: now + 60000 };
  attempts.set(ip, item);
  if (++item.count > 5)
    return reply("Please wait a minute before trying again.", 429);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: fields.email,
        subject: "Portfolio inquiry from " + fields.name,
        text: fields.message + "\n\nReply to " + fields.email,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (result.ok && (await result.json()).id)
      return reply("Your message was accepted for delivery. Thank you!", 200);
  } catch {}
  return reply(
    "Delivery could not be confirmed. Try again or open an email draft below.",
    502,
  );
}
