import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendLeadConfirmation = async (
  email: string,
  name: string
) => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const { data, error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
    to: email,
    subject: "We received your TokenTrim request",
    html: `
      <h2>Thank you, ${name}!</h2>
      <p>We have successfully received your information.</p>
      <p>Our team will review your request.</p>
      <p>— TokenTrim Team</p>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};