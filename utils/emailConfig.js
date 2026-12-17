import "dotenv/config";

/**
 * Shared email settings.
 *
 * The sender mailbox is info@apsaraofindia.com (MAIL_USER in .env can override
 * it). The domain must be verified in Resend for delivery to work.
 */
export const FROM_EMAIL = (
  process.env.MAIL_USER || "info@apsaraofindia.com"
).trim();

export const FROM_NAME = "apsara of india";

export const MAIL_FROM = `${FROM_NAME} <${FROM_EMAIL}>`;

export const SUPPORT_EMAIL = FROM_EMAIL;

/** Public site origin, trimmed so a stray space/trailing slash cannot break links. */
export const FRONTEND_URL = (
  process.env.FRONTEND_URL || "https://www.apsaraofindia.com"
)
  .trim()
  .replace(/\/+$/, "");
