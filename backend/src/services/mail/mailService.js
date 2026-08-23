import nodemailer from 'nodemailer';

const {
  MAIL_HOST,
  MAIL_PORT,
  MAIL_USERNAME,
  MAIL_PASSWORD,
  MAIL_FROM_ADDRESS = 'no-reply@example.com',
  MAIL_FROM_NAME = 'AI SaaS Dashboard',
} = process.env;

const isConfigured = Boolean(MAIL_HOST && MAIL_USERNAME && MAIL_PASSWORD);

const transporter = isConfigured
  ? nodemailer.createTransport({
      host: MAIL_HOST,
      port: Number(MAIL_PORT) || 587,
      secure: Number(MAIL_PORT) === 465,
      auth: { user: MAIL_USERNAME, pass: MAIL_PASSWORD },
    })
  : null;

/**
 * If no SMTP credentials are set (.env MAIL_* empty), falls back to logging
 * the email to the console instead of failing — lets Phase 1 be fully
 * testable locally without a real mail provider.
 */
export const mailService = {
  async send({ to, subject, html }) {
    if (!transporter) {
      console.log(`[mail:dev] Would send "${subject}" to ${to}:\n${html}\n`);
      return { delivered: false, reason: 'SMTP not configured (dev fallback logged above)' };
    }

    await transporter.sendMail({
      from: `"${MAIL_FROM_NAME}" <${MAIL_FROM_ADDRESS}>`,
      to,
      subject,
      html,
    });
    return { delivered: true };
  },
};
