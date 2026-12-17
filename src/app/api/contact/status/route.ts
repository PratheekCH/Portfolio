export const dynamic = "force-dynamic";
export function GET() {
  return Response.json(
    {
      enabled: Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
