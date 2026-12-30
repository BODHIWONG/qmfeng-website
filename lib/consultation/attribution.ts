import { LEAD_SOURCES, type ConsultationAttribution, type LeadSource } from "@/lib/consultation/types";

const SEARCH_HOSTS = ["google.", "bing.com", "search.yahoo.", "duckduckgo.com", "baidu.com"];

function lower(value: string) {
  return value.trim().toLowerCase();
}

function hostFromUrl(value: string) {
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return "";
  }
}

function exactSupportedSource(value: string): LeadSource | null {
  const normalised = lower(value).replace(/[_-]+/g, " ");
  return (
    LEAD_SOURCES.find((source) => lower(source) === normalised) ||
    null
  );
}

export function deriveLeadSource(attribution: ConsultationAttribution): LeadSource {
  const override = exactSupportedSource(attribution.sourceOverride);
  if (override) return override;

  const source = lower(attribution.utmSource);
  const medium = lower(attribution.utmMedium);
  const referrerHost = hostFromUrl(attribution.referrer);
  const hasGoogleClickId = Boolean(attribution.gclid || attribution.gbraid || attribution.wbraid);
  const isPaidMedium = ["cpc", "ppc", "paid", "paidsearch", "display", "remarketing"].some((item) =>
    medium.includes(item)
  );

  if (hasGoogleClickId || ((source.includes("google") || referrerHost.includes("google.")) && isPaidMedium)) {
    return "Google Ads";
  }
  if (source.includes("facebook") || source === "fb" || referrerHost.includes("facebook.com")) return "Facebook";
  if (source.includes("instagram") || source === "ig" || referrerHost.includes("instagram.com")) return "Instagram";
  if (source.includes("tiktok") || referrerHost.includes("tiktok.com")) return "TikTok";
  if (source.includes("linkedin") || referrerHost.includes("linkedin.com")) return "LinkedIn";
  if (source.includes("referral") || medium.includes("referral")) return "Referral";
  if (SEARCH_HOSTS.some((host) => referrerHost.includes(host))) return "Organic Search";
  if (source) return exactSupportedSource(source) || "Other";
  return "Website";
}

const CAMPAIGN_KEY = "qimen-campaign-attribution-v1";
const CAMPAIGN_TTL = 30 * 60 * 1000;
const CAMPAIGN_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid"] as const;

export function captureCampaignAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const incoming = Object.fromEntries(CAMPAIGN_FIELDS.map(key => [key, params.get(key) || ""]).filter(([, value]) => value));
  try {
    if (Object.keys(incoming).length) {
      sessionStorage.setItem(CAMPAIGN_KEY, JSON.stringify({ fields: incoming, at: Date.now() }));
      return incoming;
    }
    const saved = JSON.parse(sessionStorage.getItem(CAMPAIGN_KEY) || "null");
    if (saved?.at && Date.now() - saved.at <= CAMPAIGN_TTL && saved.fields) {
      return Object.fromEntries(CAMPAIGN_FIELDS.filter(key => typeof saved.fields[key] === "string" && saved.fields[key]).map(key => [key, saved.fields[key]]));
    }
    sessionStorage.removeItem(CAMPAIGN_KEY);
  } catch { /* Storage may be blocked. */ }
  return incoming;
}

export function collectBrowserAttribution(): ConsultationAttribution {
  if (typeof window === "undefined") {
    return {
      pageUrl: "",
      pagePath: "",
      referrer: "",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmTerm: "",
      utmContent: "",
      gclid: "",
      gbraid: "",
      wbraid: "",
      sourceOverride: "",
    };
  }

  const params = new URLSearchParams(window.location.search);
  const campaign = captureCampaignAttribution();
  return {
    pageUrl: window.location.href,
    pagePath: window.location.pathname,
    referrer: document.referrer,
    utmSource: campaign.utm_source || "",
    utmMedium: campaign.utm_medium || "",
    utmCampaign: campaign.utm_campaign || "",
    utmTerm: campaign.utm_term || "",
    utmContent: campaign.utm_content || "",
    gclid: campaign.gclid || "",
    gbraid: campaign.gbraid || "",
    wbraid: campaign.wbraid || "",
    sourceOverride: params.get("lead_source") || "",
  };
}
