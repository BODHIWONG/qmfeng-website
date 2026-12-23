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
          qm_customer_source: (lead.utm.gclid || ["cpc","ppc","paid"].includes((lead.utm.utm_medium||"").toLowerCase())) ? "google_ads" : "organic_website",
          qm_business_type: lead.consultationType || "other",
          qm_enquiry_date: lead.receivedAt.slice(0, 10),
          qm_appointment_status: "not_booked", qm_followup_status: "new",
          qm_utm_source: JSON.stringify(lead.utm),
        } }),
        cache: "no-store",
      });
      if (hs.status === 409) {
        // Existing customer: record this new enquiry as a note so repeat business is not lost.
        const search = await fetch("https://api.hubapi.com/crm/v3/objects/contacts/search", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${hubspotToken}` },
          body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: lead.email ? "email" : "phone", operator: "EQ", value: lead.email || lead.phone }] }], limit: 1 }),
          cache: "no-store",
        });
        const found = search.ok ? await search.json() : null;
        const contactId = found?.results?.[0]?.id;
        if (contactId) {
          await fetch("https://api.hubapi.com/crm/v3/objects/notes", {
            method: "POST",
            headers: { "content-type": "application/json", authorization: `Bearer ${hubspotToken}` },
            body: JSON.stringify({ properties: { hs_note_body: `Repeat enquiry ${lead.leadId}: ${lead.consultationType} / ${lead.decisionArea} / ${lead.timeframe}. Background: ${lead.background}. UTM: ${JSON.stringify(lead.utm)}` }, associations: [{ to: { id: contactId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }] }] }),
            cache: "no-store",
          });
          await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
            method: "PATCH",
            headers: { "content-type": "application/json", authorization: `Bearer ${hubspotToken}` },
            body: JSON.stringify({ properties: { qm_enquiry_date: lead.receivedAt.slice(0, 10), qm_followup_status: "new", qm_appointment_status: "not_booked" } }),
            cache: "no-store",
          });
        }
      }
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
