import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendBudgetAlert = async (total) => {
  try {
    const response = await resend.emails.send({
      from: "onboarding@resend.dev", 
      to: process.env.ALERT_EMAIL,
      subject: "🚨 Budget Limit Exceeded!",
      text: `⚠️ Your total expenses have exceeded the budget limit of $${process.env.BUDGET_LIMIT}.
Current total: $${total}`,
    });
    console.log("✅ Budget alert sent! Full response:", JSON.stringify(response, null, 2));
  } catch (err) {
    console.error("❌ Failed to send email:", err.message);
    console.error(err);
  }
};
