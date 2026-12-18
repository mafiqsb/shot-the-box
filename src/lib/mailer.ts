import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendOtpEmail(to: string, code: string): Promise<void> {
  await transporter.sendMail({
    from: `"Shot The Box" <${process.env.SMTP_USER}>`,
    to,
    subject: "Your login code — Shot The Box Admin",
    text: `Your login code is: ${code}\n\nThis code expires in 10 minutes.\n\nIf you didn't request this, you can ignore this email.`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; background: #FAF8F4;">
        <p style="font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: #B5654D; margin-bottom: 24px;">Shot The Box Admin</p>
        <h1 style="font-size: 28px; color: #1C1917; font-weight: 400; margin-bottom: 16px;">Your login code</h1>
        <p style="color: #57534E; font-size: 15px; line-height: 1.6; margin-bottom: 32px;">
          Use this code to sign in to the admin dashboard. It expires in 10 minutes.
        </p>
        <div style="background: #1C1917; color: #FAF8F4; text-align: center; padding: 20px; font-size: 32px; letter-spacing: 0.3em; font-family: monospace;">
          ${code}
        </div>
        <p style="color: #A8A29E; font-size: 13px; margin-top: 32px; line-height: 1.5;">
          If you didn't request this code, you can safely ignore this email.
        </p>
      </div>
    `,
  });
}
