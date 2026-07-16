import { NextResponse } from "next/server";
import { designPartnerFormSchema } from "@/lib/validation";
import { sendFormEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const ip = request.headers.get("x-forwarded-for") || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const result = designPartnerFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    if (result.data.website) {
      return NextResponse.json({ success: true });
    }

    const emailResult = await sendFormEmail({
      type: "design-partner",
      data: result.data as unknown as Record<string, string | number | boolean | undefined | null>,
    });

    if (!emailResult.success && !emailResult.skipped) {
      return NextResponse.json(
        { error: "Failed to send. Please try again or email us directly." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
