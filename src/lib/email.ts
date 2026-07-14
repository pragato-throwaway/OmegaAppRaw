import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

const from = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

async function send(options: {
  to: string;
  subject: string;
  html: string;
  headers?: Record<string, string>;
}) {
  if (!resend) {
    console.log("[email] No RESEND_API_KEY set — logging instead of sending:");
    console.log(`  To: ${options.to}`);
    console.log(`  Subject: ${options.subject}`);
    console.log(`  HTML: ${options.html.slice(0, 200)}...`);
    return;
  }

  await resend.emails.send({ from, ...options });
}

export async function sendVerificationEmail(email: string, token: string) {
  const verifyUrl = `${baseUrl}/subscribe/verify?token=${token}`;

  await send({
    to: email,
    subject: "Verify your subscription",
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h1 style="font-size: 24px;">Confirm your subscription</h1>
        <p>Thanks for signing up! Click the link below to verify your email address:</p>
        <p>
          <a href="${verifyUrl}" style="display: inline-block; padding: 12px 24px; background: #2563eb; color: #fff; text-decoration: none; border-radius: 8px;">
            Verify Email
          </a>
        </p>
        <p style="color: #666; font-size: 14px;">
          If you didn't sign up, you can safely ignore this email.
        </p>
      </div>
    `,
  });
}

export async function sendNewsletterEmail(
  to: string,
  subject: string,
  htmlContent: string,
  unsubToken: string
) {
  const unsubUrl = `${baseUrl}/unsubscribe?token=${unsubToken}`;

  await send({
    to,
    subject,
    headers: {
      "List-Unsubscribe": `<${unsubUrl}>`,
    },
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        ${htmlContent}
        <hr style="margin-top: 32px; border: none; border-top: 1px solid #e5e5e5;" />
        <p style="color: #666; font-size: 12px;">
          <a href="${unsubUrl}" style="color: #666;">Unsubscribe</a>
        </p>
      </div>
    `,
  });
}
