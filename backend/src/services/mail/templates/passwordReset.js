/** @param {{ name: string, resetUrl: string }} data */
export function passwordResetTemplate({ name, resetUrl }) {
  return `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
      <h2>Reset your password</h2>
      <p>Hi ${name},</p>
      <p>We received a request to reset your password. Click the button below to choose a new one. This link expires in 30 minutes.</p>
      <p style="margin: 24px 0;">
        <a href="${resetUrl}" style="background:#5B4FE9;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none;">
          Reset password
        </a>
      </p>
      <p>If you didn't request this, you can safely ignore this email.</p>
    </div>
  `;
}
