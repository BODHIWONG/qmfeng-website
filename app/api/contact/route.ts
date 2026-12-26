import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { deriveLeadSource } from "@/lib/consultation/attribution";
import type {
  ConsultationSubmission,
  ConsultationSubmissionResponse,
} from "@/lib/consultation/types";
import { validateConsultationSubmission } from "@/lib/consultation/validation";
import { isZohoConfigured } from "@/lib/zoho/client";
import { submitConsultationToZoho } from "@/lib/zoho/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 24_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const IDEMPOTENCY_TTL_MS = 10 * 60 * 1000;

type CachedResponse = {
  expiresAt: number;
  response: ConsultationSubmissionResponse;
};

type ContactRuntimeCache = typeof globalThis & {
  __qimenContactRateLimits?: Map<string, number[]>;
  __qimenContactResponses?: Map<string, CachedResponse>;
  __qimenContactInFlight?: Map<string, Promise<ConsultationSubmissionResponse>>;
};

const runtimeCache = globalThis as ContactRuntimeCache;
const rateLimits = runtimeCache.__qimenContactRateLimits || new Map<string, number[]>();
const cachedResponses = runtimeCache.__qimenContactResponses || new Map<string, CachedResponse>();
const inFlight = runtimeCache.__qimenContactInFlight || new Map<string, Promise<ConsultationSubmissionResponse>>();
runtimeCache.__qimenContactRateLimits = rateLimits;
runtimeCache.__qimenContactResponses = cachedResponses;
runtimeCache.__qimenContactInFlight = inFlight;

function clientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (rateLimits.get(ip) || []).filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  rateLimits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

function cleanupCaches() {
  const now = Date.now();
  for (const [key, item] of cachedResponses.entries()) {
    if (item.expiresAt <= now) cachedResponses.delete(key);
  }
  for (const [ip, entries] of rateLimits.entries()) {
    const recent = entries.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
    if (recent.length) rateLimits.set(ip, recent);
    else rateLimits.delete(ip);
  }
}

function referenceId() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `QML-${date}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

function idempotencyKey(submission: ConsultationSubmission, ip: string) {
  if (submission.idempotencyKey) return `client:${submission.idempotencyKey}`;
  return `fingerprint:${createHash("sha256")
    .update([ip, submission.phone, submission.email, submission.consultationType, submission.message].join("|"))
    .digest("hex")}`;
}

async function submitToLegacyWebhook(submission: ConsultationSubmission, reference: string) {
  const target = process.env.QIMEN_LEADS_WEBHOOK_URL?.trim() || process.env.APPOINTMENT_WEBHOOK_URL?.trim();
  if (!target) throw new Error("LEAD_DESTINATION_NOT_CONFIGURED");

  const source = deriveLeadSource(submission.attribution);
  const endpoint = new URL(target);
  const fields: Record<string, string> = {
    name: submission.name,
    whatsapp: submission.phone,
    phone: submission.phone,
    email: submission.email,
    service: submission.consultationType,
    consultationType: submission.consultationType,
    message: submission.message,
    source,
    pageUrl: submission.attribution.pageUrl || submission.attribution.pagePath,
    referrer: submission.attribution.referrer,
    utm_source: submission.attribution.utmSource,
    utm_medium: submission.attribution.utmMedium,
    utm_campaign: submission.attribution.utmCampaign,
    gclid: submission.attribution.gclid,
    reference,
    consent: "yes",
    submittedAt: new Date().toISOString(),
  };

  Object.entries(fields).forEach(([key, value]) => {
    if (value) endpoint.searchParams.set(key, value);
  });

  if (endpoint.protocol !== "https:") throw new Error("LEAD_WEBHOOK_INSECURE");
  const response = await fetch(endpoint.toString(), { method: "GET", cache: "no-store", signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`LEAD_WEBHOOK_FAILED:${response.status}`);
  // A HTTP 2xx alone does not prove durable storage.
  const acknowledgement = await response.json().catch(() => null);
  if (acknowledgement?.ok === false || acknowledgement?.success === false || acknowledgement?.error) {
    throw new Error("LEAD_WEBHOOK_REJECTED");
  }
  const confirmed = acknowledgement?.stored === true && acknowledgement?.reference === reference;
  if (!confirmed) {
    console.warn("[QimenContactStorageUnverified]", { reference, destination: "legacy_webhook" });
    if (process.env.CONTACT_REQUIRE_STORAGE_ACK === "true") throw new Error("LEAD_STORAGE_UNVERIFIED");
  }
}

// Notify only after the existing lead destination acknowledges the submission.
async function notifyAdmin(submission: ConsultationSubmission, reference: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[QimenContactNotificationFailed]", { reference, reason: "missing_resend_api_key" });
    return;
  }
  const from = process.env.CONTACT_EMAIL_FROM?.trim() ||
    process.env.COURSE_EMAIL_FROM?.trim() || "Qimen Strategy <registration@qmfeng.com>";
  const text = [
    "启明遁甲官网新增咨询 / New website enquiry",
    "Reference: " + reference,
    "Received: " + new Date().toISOString(),
    "Name: " + (submission.name || "-"),
    "Phone / WhatsApp: " + submission.phone,
    "Email: " + (submission.email || "-"),
    "Consultation: " + submission.consultationType,
    "Source: " + deriveLeadSource(submission.attribution),
    "Message: " + (submission.message || "-"),
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: "Bearer " + apiKey,
        "content-type": "application/json",
        "Idempotency-Key": "contact-" + reference,
      },
      body: JSON.stringify({
        from,
        to: ["info@qmfeng.com"],
        subject: "【启明遁甲】官网新增客户咨询 " + reference,
        text,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || typeof result?.id !== "string") {
      console.error("[QimenContactNotificationFailed]", { reference, status: response.status });
      return;
    }
    console.info("[QimenContactNotificationAccepted]", { reference, emailId: result.id });
  } catch {
    console.error("[QimenContactNotificationFailed]", { reference, reason: "network_or_timeout" });
  }
}

async function processSubmission(
  submission: ConsultationSubmission,
  reference: string
): Promise<ConsultationSubmissionResponse> {
  if (isZohoConfigured()) {
    const result = await submitConsultationToZoho(submission, reference);
    console.info("[QimenContactSubmitted]", {
      reference,
      destination: "zoho_crm",
      action: result.action,
      leadSource: result.leadSource,
    });
    await notifyAdmin(submission, reference);
    return { ok: true, reference, duplicate: result.action === "update" };
  }

  await submitToLegacyWebhook(submission, reference);
  console.warn("[QimenContactWebhookFallback]", {
    reference,
    reason: "zoho_not_configured",
  });
  await notifyAdmin(submission, reference);
  return { ok: true, reference };
}

export async function POST(request: NextRequest) {
  cleanupCaches();

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json<ConsultationSubmissionResponse>(
      { ok: false, error: "The enquiry is too large. Please shorten the message and try again." },
      { status: 413 }
    );
  }

  const raw = await request.json().catch(() => null);
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return NextResponse.json<ConsultationSubmissionResponse>(
      { ok: false, error: "Please check the form and try again." },
      { status: 400 }
    );
  }

  const rawRecord = raw as Record<string, unknown>;
  if (typeof rawRecord.website === "string" && rawRecord.website.trim()) {
    return NextResponse.json<ConsultationSubmissionResponse>({ ok: true, reference: referenceId() });
  }

  const validation = validateConsultationSubmission(raw);
  if (!validation.success) {
    return NextResponse.json<ConsultationSubmissionResponse>(
      {
        ok: false,
        error: "Please correct the highlighted fields.",
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  const ip = clientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json<ConsultationSubmissionResponse>(
      {
        ok: false,
        error: "Too many attempts were received. Please wait a few minutes or contact us on WhatsApp.",
      },
      { status: 429, headers: { "Retry-After": "600" } }
    );
  }

  const key = idempotencyKey(validation.data, ip);
  const cached = cachedResponses.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json({ ...cached.response, duplicate: true });
  }

  const active = inFlight.get(key);
  if (active) {
    try {
      const result = await active;
      return NextResponse.json({ ...result, duplicate: true });
    } catch {
      return NextResponse.json<ConsultationSubmissionResponse>(
        { ok: false, error: "We could not submit your enquiry. Please try again or contact us on WhatsApp." },
        { status: 502 }
      );
    }
  }

  const reference = referenceId();
  const task = processSubmission(validation.data, reference);
  inFlight.set(key, task);

  try {
    const response = await task;
    cachedResponses.set(key, { response, expiresAt: Date.now() + IDEMPOTENCY_TTL_MS });
    return NextResponse.json(response);
  } catch (error) {
    const errorCode = error instanceof Error ? error.message.split(":")[0] : "UNKNOWN";
    console.error("[QimenContactSubmissionError]", { reference, errorCode });
    return NextResponse.json<ConsultationSubmissionResponse>(
      {
        ok: false,
        error:
          "We could not submit your enquiry at this moment. Your information has not been cleared. Please try again or contact us directly on WhatsApp.",
      },
      { status: 502 }
    );
  } finally {
    inFlight.delete(key);
  }
}
