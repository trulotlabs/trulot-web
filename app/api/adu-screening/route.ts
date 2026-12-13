import { intake, recordQualifiedAddress, resolveCityParcel } from "@/lib/adu-intake";

export async function POST(request: Request) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return Response.json({ message: "Intake is temporarily unavailable." }, { status: 503 });
  }

  const payload = await request.json().catch(() => null);
  const parsed = intake.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ message: "Check your APN, email and project details." }, { status: 400 });
  }

  try {
    const addresses = await resolveCityParcel(parsed.data.apn);
    if (addresses.length === 0) {
      return Response.json({
        message: "We couldn’t match that APN to a City of San Diego property. Check the number and try again.",
      }, { status: 422 });
    }

    await recordQualifiedAddress(
      parsed.data,
      addresses,
      token,
      process.env.VERCEL_ENV === "production" ? "production" : "verification",
    );
    // Use the same public receipt for both outcomes to avoid exposing prior submissions.
    return Response.json({ message: "Your ADU screening request is on file." }, {
      status: 200,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  } catch {
    return Response.json({
      message: "We couldn’t confirm receipt right now. Please try again.",
    }, { status: 503 });
  }
}
