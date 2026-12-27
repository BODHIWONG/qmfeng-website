import { NextRequest, NextResponse } from "next/server";
import { normalizePhone } from "@/lib/consultation/phone";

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


// HubSpot qm_business_type is an enumeration; the appointment form sends
// display labels, so map them before saving or HubSpot rejects the lead.
const BUSINESS_TYPES = new Set([
  "commercial_fengshui", "residential_fengshui", "qimen_decision",
  "course", "date_selection", "annual_consultation", "other",
]);

function businessType(consultationType: string) {
  if (BUSINESS_TYPES.has(consultationType)) return consultationType;
  const value = consultationType.toLowerCase();
  if (/commercial|office|shop|factory|企业|商业|办公室|店铺|工厂/.test(value)) return "commercial_fengshui";
  if (/residential|home|house|住宅|家居|阳宅/.test(value)) return "residential_fengshui";
  if (/course|training|课程|培训/.test(value)) return "course";
  if (/date selection|择日/.test(value)) return "date_selection";
  if (/annual|bazi|流年|八字/.test(value)) return "annual_consultation";
  if (/qimen|decision|career|partnership|investment|奇门|决策/.test(value)) return "qimen_decision";
  return "other";
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AppointmentPayload;

    const lead = {
      leadId: createLeadId(),
      receivedAt: new Date().toISOString(),
      source: "qmfeng.com/appointment",
      name: clean(body.name),
      phone: normalizePhone(clean(body.phone)),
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
        { ok: false, error: "Name, a valid WhatsApp / Phone number (including country code for overseas numbers), and Background / Question are required." },
        { status: 400 },
      );
    }


    const enquirySummary = `[${lead.leadId}] ${lead.consultationType || "-"} / ${lead.decisionArea || "-"} / ${lead.timeframe || "-"} / ${lead.language || "-"}. Background: ${lead.background} UTM: ${JSON.stringify(lead.utm)}`;
    const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN;
    if (hubspotToken) {
      const hs = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${hubspotToken}` },
        body: JSON.stringify({ properties: {
          firstname: lead.name, phone: lead.phone, email: lead.email || undefined,
          qm_customer_source: (lead.utm.gclid || ["cpc","ppc","paid"].includes((lead.utm.utm_medium||"").toLowerCase())) ? "google_ads" : "organic_website",
          qm_business_type: businessType(lead.consultationType),
          message: enquirySummary,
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
          body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: lead.email ? "email" : "phone", operator: "EQ", value: lead.email || lead.phone }] }], properties: ["message"], limit: 1 }),
          cache: "no-store",
        });
        const found = search.ok ? await search.json() : null;
        const contactId = found?.results?.[0]?.id;
        if (!contactId) {
          console.error("[QimenAppointmentHubSpotRepeatLookupFailed]", { leadId: lead.leadId, status: search.status });
          return NextResponse.json({ ok: false, error: "Unable to save appointment. Please contact us on WhatsApp." }, { status: 502 });
        }
        // The production Service Key has contacts read/write only; notes /
        // engagements scopes are not selectable, so a Note write may fail.
        // The contact PATCH below is the record of truth for a repeat
        // enquiry: it appends this enquiry to the contact message instead
        // of silently losing the background when the Note is rejected.
        const note = await fetch("https://api.hubapi.com/crm/v3/objects/notes", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${hubspotToken}` },
          body: JSON.stringify({ properties: { hs_note_body: `Repeat enquiry ${enquirySummary}` }, associations: [{ to: { id: contactId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }] }] }),
          cache: "no-store",
        });
        if (!note.ok) {
          console.error("[QimenAppointmentHubSpotNoteFailed]", { leadId: lead.leadId, status: note.status });
        }
        const previousMessage = found?.results?.[0]?.properties?.message || "";
        const message = (previousMessage ? `${previousMessage}\n\n---\n${enquirySummary}` : enquirySummary).slice(-6000);
        const patch = await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
          method: "PATCH",
          headers: { "content-type": "application/json", authorization: `Bearer ${hubspotToken}` },
          body: JSON.stringify({ properties: { phone: lead.phone, message, qm_business_type: businessType(lead.consultationType), qm_enquiry_date: lead.receivedAt.slice(0, 10), qm_followup_status: "new", qm_appointment_status: "not_booked" } }),
          cache: "no-store",
        });
        if (!patch.ok) {
          console.error("[QimenAppointmentHubSpotRepeatSaveFailed]", { leadId: lead.leadId, status: patch.status });
          return NextResponse.json({ ok: false, error: "Unable to save appointment. Please contact us on WhatsApp." }, { status: 502 });
        }
      }
      if (!hs.ok && hs.status !== 409) {
        console.error("[QimenAppointmentHubSpotFailed]", { leadId: lead.leadId, status: hs.status });
        return NextResponse.json({ ok: false, error: "Unable to save appointment. Please contact us on WhatsApp." }, { status: 502 });
      }
    }
    if (!hubspotToken) {
      // A webhook-only success must not look like a HubSpot save in logs:
      // the 2026-12-24 end-to-end test returned ok with no HubSpot contact.
      console.error("[QimenAppointmentHubSpotNotConfigured]", { leadId: lead.leadId });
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
      hubspotConfigured: Boolean(hubspotToken),
    });
  } catch (error) {
    console.error("[QimenAppointmentLeadError]", error);

    return NextResponse.json(
      { ok: false, error: "Unable to submit the appointment request. Please try again." },
      { status: 500 },
    );
  }
}
