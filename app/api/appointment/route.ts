import { NextRequest, NextResponse } from "next/server";

type AppointmentPayload = {
  name?: string;
  phone?: string;
  email?: string;
  consultationType?: string;
  decisionArea?: string;
  timeframe?: string;
  language?: string;
  background?: string;
  pageUrl?: string;
  referrer?: string;
  userAgent?: string;
  utm?: Record<string, string>;
};

function clean(value: unknown) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, 2000);
}

function cleanRecord(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, entry]) => [
      key.slice(0, 80),
      clean(entry).slice(0, 300),
    ]),
  );
}

function createLeadId() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `QMS-${datePart}-${randomPart}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AppointmentPayload;

    const lead = {
      leadId: createLeadId(),
      receivedAt: new Date().toISOString(),
      source: "qmfeng.com/appointment",
      name: clean(body.name),
      phone: clean(body.phone),
      email: clean(body.email),
      consultationType: clean(body.consultationType),
      decisionArea: clean(body.decisionArea),
      timeframe: clean(body.timeframe),
      language: clean(body.language),
      background: clean(body.background),
      pageUrl: clean(body.pageUrl),
      referrer: clean(body.referrer),
      userAgent: clean(body.userAgent),
      utm: cleanRecord(body.utm),
    };

    if (!lead.name || !lead.phone || !lead.background) {
      return NextResponse.json(
        { ok: false, error: "Name, WhatsApp / Phone and Background / Question are required." },
        { status: 400 },
      );
    }


    const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN;
    if (hubspotToken) {
      const hs = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${hubspotToken}` },
        body: JSON.stringify({ properties: {
          firstname: lead.name, phone: lead.phone, email: lead.email || undefined,
          qm_customer_source: lead.utm.utm_source === "google" ? "google_ads" : "organic_website",
          qm_business_type: lead.consultationType || "other",
          qm_enquiry_date: lead.receivedAt.slice(0, 10),
          qm_appointment_status: "not_booked", qm_followup_status: "new",
          qm_utm_source: JSON.stringify(lead.utm),
        } }),
        cache: "no-store",
      });
      if (!hs.ok && hs.status !== 409) {
        console.error("[QimenAppointmentHubSpotFailed]", { leadId: lead.leadId, status: hs.status });
        return NextResponse.json({ ok: false, error: "Unable to save appointment. Please contact us on WhatsApp." }, { status: 502 });
      }
    }
    const webhookUrl = process.env.APPOINTMENT_WEBHOOK_URL;

    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
        cache: "no-store",
      });

      if (!webhookResponse.ok) {
        console.error("[QimenAppointmentLeadWebhookFailed]", { leadId: lead.leadId, status: webhookResponse.status });
        return NextResponse.json({ ok: false, error: "Unable to save appointment. Please contact us on WhatsApp." }, { status: 502 });
      }
    }

    if (!webhookUrl && !hubspotToken) {
      console.error("[QimenAppointmentLeadNoWebhook]", { leadId: lead.leadId });
      return NextResponse.json({ ok: false, error: "Appointment system unavailable. Please contact us on WhatsApp." }, { status: 503 });
    }
    console.info("[QimenAppointmentLead]", JSON.stringify({ leadId: lead.leadId, consultationType: lead.consultationType }));

    return NextResponse.json({
      ok: true,
      leadId: lead.leadId,
      receivedAt: lead.receivedAt,
      webhookConfigured: Boolean(webhookUrl),
    });
  } catch (error) {
    console.error("[QimenAppointmentLeadError]", error);

    return NextResponse.json(
      { ok: false, error: "Unable to submit the appointment request. Please try again." },
      { status: 500 },
    );
  }
}
