import { Resend } from "resend";
import "dotenv/config";
import { MAIL_FROM, FRONTEND_URL } from "../utils/emailConfig.js";

const resend = new Resend(process.env.RESEND_API_KEY);

export const verifyEmail = async (token, email) => {
  try {
    const verifyUrl = `${FRONTEND_URL}/verify/${token}`;
    const mailConfigurations = {
      from: MAIL_FROM,
      to: email,
      subject: "Verify your email — apsara of india",
      html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2>Email Verification</h2>
                    <p>Thank you for registering on apsara of india! Please click the link below to verify your email:</p>
                    <a href="${verifyUrl}" style="background-color: #9333ea; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                        Verify Email
                    </a>
                    <p style="margin-top: 20px; color: #999; font-size: 12px;">Or copy this link: ${verifyUrl}</p>
                    <p style="margin-top: 20px; color: #999; font-size: 12px;">Need help? Contact us at info@apsaraofindia.com</p>
                </div>
            `,
    };

    const info = await resend.emails.send(mailConfigurations);
    if (info.error) {
      throw new Error(info.error.message);
    }
    return info;
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw error;
  }
};
