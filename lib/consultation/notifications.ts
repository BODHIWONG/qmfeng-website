// Server-only: keep the private enquiry narrative in CRM, not in notification emails.
export type NotificationStatus = "accepted" | "failed" | "not_requested";
export type ConsultationNotifications = { admin: NotificationStatus; customer: NotificationStatus };

type Enquiry = { reference: string; email: string; phone: string; consultationType: string; source: string; chinese?: boolean };
const DEFAULT_ADMIN = "info@qmfeng.com";
const DEFAULT_FROM = "Qimen Strategy Feng Shui <registration@qmfeng.com>";
const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

async function send(to: string, subject: string, text: string, reference: string, audience: "admin" | "customer"): Promise<NotificationStatus> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONSULTATION_EMAIL_FROM?.trim() || process.env.COURSE_EMAIL_FROM?.trim() || DEFAULT_FROM;
  const replyTo = process.env.CONSULTATION_REPLY_TO?.trim() || DEFAULT_ADMIN;
  if (!apiKey || !validEmail(to) || !validEmail(replyTo)) {
    console.error("[QimenConsultationNotificationUnavailable]", { reference, audience });
    return "failed";
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json", "Idempotency-Key": `consultation-${reference}-${audience}` },
      body: JSON.stringify({ from, to: [to], subject, text, reply_to: replyTo }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const result = response.ok ? await response.json().catch(() => null) : null;
    if (!response.ok || typeof result?.id !== "string" || !result.id) {
      console.error("[QimenConsultationNotificationRejected]", { reference, audience, status: response.status });
      return "failed";
    }
    console.info("[QimenConsultationNotificationAccepted]", { reference, audience, providerId: result.id });
    return "accepted";
  } catch {
    console.error("[QimenConsultationNotificationError]", { reference, audience });
    return "failed";
  }
}

export async function sendConsultationNotifications(enquiry: Enquiry): Promise<ConsultationNotifications> {
  const admin = process.env.CONSULTATION_ADMIN_EMAIL?.trim() || process.env.COURSE_ADMIN_EMAIL?.trim() || DEFAULT_ADMIN;
  const { reference, phone, consultationType, source, email, chinese } = enquiry;
  const customerSubject = chinese ? `启明遁甲｜已收到咨询申请 ${reference}` : `Qimen Strategy Feng Shui | Enquiry received ${reference}`;
  const customerText = chinese
    ? `感谢您联系启明遁甲。您的咨询申请已收到。\n申请编号：${reference}\n我们将通过您提供的联系方式与您沟通。此邮件不代表预约时间已确认。\n如需补充资料，请通过 WhatsApp +65 8941 8791 联系我们并提供申请编号。\n启明遁甲 Qimen Strategy Feng Shui`
    : `Thank you for contacting Qimen Strategy Feng Shui. Your enquiry has been received.\nReference: ${reference}\nWe will contact you using the contact details provided. This is not a confirmed appointment.\nTo add information, contact us on WhatsApp +65 8941 8791 and quote your reference.\nQimen Strategy Feng Shui`;
  const [adminStatus, customerStatus] = await Promise.all([
    send(admin, `【启明遁甲】新咨询申请 ${reference}`, `新网站咨询已保存 / New website enquiry saved\n编号 / Reference: ${reference}\n咨询方向 / Type: ${consultationType}\n来源 / Source: ${source}\n电话 / WhatsApp: ${phone}\n请查看 CRM 原始记录并跟进。敏感背景资料不在邮件中转发。\nReview the CRM record and follow up; private background details are not included in this email.`, reference, "admin"),
    email ? send(email, customerSubject, customerText, reference, "customer") : Promise.resolve("not_requested" as const),
  ]);
  return { admin: adminStatus, customer: customerStatus };
}
