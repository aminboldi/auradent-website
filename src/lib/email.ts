import { Resend } from "resend";

let resend: Resend | null = null;

function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}
const contactToEmail = process.env.CONTACT_TO_EMAIL || "";

function sanitize(str: string): string {
  return str.replace(/<[^>]*>/g, "").trim();
}

interface FormEmailParams {
  type: "contact" | "design-partner" | "workshop" | "advisor";
  data: Record<string, string | number | boolean | undefined | null>;
}

export async function sendFormEmail({ type, data }: FormEmailParams) {
  const typeLabel = {
    contact: "General Contact",
    "design-partner": "Design Partner Application",
    workshop: "Workshop Request",
    advisor: "Advisor / Research Inquiry",
  }[type];

  const rows = Object.entries(data)
    .filter(([key]) => key !== "website" && key !== "consent" && key !== "noPatientData" && !key.startsWith("utm_") && !key.startsWith("attribution_"))
    .map(([key, value]) => {
      const label = key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase());
      return `<tr><td style="padding:8px 12px;border:1px solid #DDE1E6;font-weight:600;color:#162238;vertical-align:top">${sanitize(label)}</td><td style="padding:8px 12px;border:1px solid #DDE1E6;color:#657184">${sanitize(String(value || ""))}</td></tr>`;
    })
    .join("");

  try {
    const client = getResend();
    if (!client) {
      console.warn("RESEND_API_KEY not set — skipping email send");
      return { success: true, skipped: true };
    }

    const result = await client.emails.send({
      from: `AuraDent <noreply@${process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).hostname : "auradent.ir"}>`,
      to: contactToEmail,
      subject: `[AuraDent] New ${typeLabel} Submission`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:600px">
          <h2 style="color:#162238;margin-bottom:16px">New ${sanitize(typeLabel)} Submission</h2>
          <table style="width:100%;border-collapse:collapse;border:1px solid #DDE1E6">
            ${rows}
          </table>
          <p style="color:#657184;font-size:12px;margin-top:16px">
            This message was submitted through the AuraDent marketing website. 
            Verify sender intent before engaging.
          </p>
        </div>
      `,
    });

    return { success: true, id: result.data?.id };
  } catch (error) {
    console.error("Resend email error:", error);
    return { success: false, error: "Failed to send email" };
  }
}
