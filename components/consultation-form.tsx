"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { AlertCircle, Loader2, Send } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { collectBrowserAttribution } from "@/lib/consultation/attribution";
import { type ConsultationSubmissionResponse, type ConsultationType } from "@/lib/consultation/types";
import { validateConsultationSubmission } from "@/lib/consultation/validation";

type FieldName = "name" | "phone" | "email" | "consultationType" | "message" | "consent";
type FieldErrors = Partial<Record<FieldName, string>>;

type FormState = {
  name: string;
  phone: string;
  email: string;
  consultationType: ConsultationType | "";
  message: string;
  consent: boolean;
  website: string;
};

type Props = { defaultConsultationType?: ConsultationType; className?: string };

const DISPLAY_TYPES: ConsultationType[] = [
  "Personal Decision",
  "Feng Shui",
  "Bazi",
  "Business Advisory",
  "Chairman & Founder Advisory",
  "Family Business & Succession",
  "Other",
];

const TYPE_LABELS: Partial<Record<ConsultationType, { zh: string; en: string }>> = {
  "Business Advisory": { zh: "企业战略与经营咨询", en: "Business Strategy Advisory" },
  "Chairman & Founder Advisory": { zh: "董事长与创始人顾问", en: "Chairman & Founder Advisory" },
  "Family Business & Succession": { zh: "家族企业与传承", en: "Family Business & Succession" },
  "Personal Decision": { zh: "个人与商业决策咨询", en: "Personal & Business Decision Advisory" },
  "Feng Shui": { zh: "个人与企业风水布局", en: "Personal & Business Feng Shui Planning" },
  Bazi: { zh: "八字 / 2027 流年咨询", en: "BaZi / 2027 Annual Consultation" },
  Other: { zh: "其他", en: "Other" },
};

const QUERY_TYPE_MAP: Record<string, ConsultationType> = {
  business: "Business Advisory",
  "business-advisory": "Business Advisory",
  chairman: "Chairman & Founder Advisory",
  founder: "Chairman & Founder Advisory",
  succession: "Family Business & Succession",
  family: "Family Business & Succession",
  personal: "Personal Decision",
  decision: "Personal Decision",
  fengshui: "Feng Shui",
  "feng-shui": "Feng Shui",
  bazi: "Bazi",
  "annual-bazi": "Bazi",
  liunian: "Bazi",
  other: "Other",
};

function makeIdempotencyKey() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function ConsultationForm({ defaultConsultationType, className = "" }: Props) {
  const { t } = useLanguage();
  const formId = useId();
  const consentId = formId + "-consent";
  const phoneHintId = formId + "-phone-hint";
  const pathname = usePathname();
  const router = useRouter();
  const idempotencyKey = useRef("");
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    consultationType: defaultConsultationType || "",
    message: "",
    consent: false,
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    idempotencyKey.current = makeIdempotencyKey();
    const params = new URLSearchParams(window.location.search);
    const requested = (params.get("type") || params.get("consultation") || "").trim().toLowerCase();
    const selected = QUERY_TYPE_MAP[requested];
    if (selected) setForm((current) => ({ ...current, consultationType: selected }));
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => ({ ...current, [key]: undefined }));
    setFormError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setFieldErrors({});
    const payload = {
      ...form,
      idempotencyKey: idempotencyKey.current || makeIdempotencyKey(),
      attribution: collectBrowserAttribution(),
    };
    const validation = validateConsultationSubmission(payload);
    if (!validation.success) {
      setFieldErrors(validation.fieldErrors);
      setFormError(t("请检查标示的项目。", "Please check the highlighted fields."));
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const result = (await response.json().catch(() => null)) as ConsultationSubmissionResponse | null;
      if (!response.ok || !result?.ok || !result.reference) throw new Error(result?.error || "SUBMISSION_FAILED");
      sessionStorage.setItem("qimen-contact-success", JSON.stringify({ reference: result.reference, consultationType: form.consultationType, recordedAt: Date.now() }));
      const locale = pathname.startsWith("/zh") ? "zh" : pathname.startsWith("/en") ? "en" : "";
      router.push(`${locale ? `/${locale}` : ""}/contact-success?ref=${encodeURIComponent(result.reference)}`);
    } catch {
      setFormError(t("目前无法提交，请稍后再试或直接通过WhatsApp联系我们。", "We could not submit your enquiry. Please try again or contact us on WhatsApp."));
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "w-full border border-[#8D8578] bg-[#FDFBF7] px-4 py-3.5 text-[#202124] placeholder:text-[#66625C] focus:border-[#6B5A40]";

  const localizedErrors: Partial<Record<FieldName,string>> = {
    phone:t("请输入有效的新加坡八位号码，或带国家区号的海外号码。","Enter an eight-digit Singapore number or an international number with country code."),
    email:t("请输入有效的电子邮件地址。","Enter a valid email address."),
    consultationType:t("请选择咨询方向。","Choose an advisory area."),
    consent:t("请确认资料使用同意。","Confirm your consent to the use of the information.")
  };
  const fieldProps=(name:FieldName)=>({name,"aria-invalid":!!fieldErrors[name],"aria-describedby":fieldErrors[name]?"error-"+name:undefined});
  const error=(name:FieldName)=>fieldErrors[name]?<span id={"error-"+name} className="mt-2 block text-xs font-medium text-[#9D2727]">{localizedErrors[name]||fieldErrors[name]}</span>:null;
  const fieldClass=(name:FieldName)=>fieldErrors[name]?inputClass.replace("border-[#8D8578]","border-[#9D2727]").replace("bg-[#FDFBF7]","bg-[#FDF4F2]"):inputClass;
  return (
    <form ref={formRef} onSubmit={submit} noValidate className={`border border-[#B8B0A3] bg-[#F5F2EC] p-6 text-[#202124] md:p-8 ${className}`}>
      <input name="website" value={form.website} onChange={(e) => update("website", e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" />

      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#6B5A40]">{t("私密咨询申请", "Private Consultation Request")}</p>
        <h2 className="mt-3 text-xl font-semibold leading-snug text-balance text-[#202124] sm:text-2xl">{t("请简要说明您正在面对的决定或情况。", "Tell us briefly about the decision or situation you are facing.")}</h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label><span className="mb-2 block text-sm font-semibold text-[#202124]">{t("姓名（选填）", "Name (optional)")}</span><input {...fieldProps("name")} className={fieldClass("name")} value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" /></label>
        <label><span className="mb-2 block text-sm font-semibold text-[#202124]">{t("电话 / WhatsApp *", "Phone / WhatsApp *")}</span><input {...fieldProps("phone")} required placeholder="+65" aria-describedby={[phoneHintId, fieldErrors.phone ? "error-phone" : ""].filter(Boolean).join(" ")} className={fieldClass("phone")} value={form.phone} onChange={(e) => update("phone", e.target.value)} autoComplete="tel" type="tel" maxLength={40} /><span id={phoneHintId} className="mt-1.5 block text-xs leading-5 text-[#66625C]">{t("新加坡号码默认 +65；海外号码请加国家区号。", "Singapore numbers default to +65; for overseas numbers, include your country code.")}</span>{error("phone")}</label>
      </div>

      <label className="mt-5 block"><span className="mb-2 block text-sm font-semibold text-[#202124]">{t("电子邮件（选填）", "Email (optional)")}</span><input {...fieldProps("email")} className={fieldClass("email")} type="email" value={form.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" />{error("email")}</label>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-semibold text-[#202124]">{t("咨询方向 *", "Advisory Area *")}</span>
        <select {...fieldProps("consultationType")} required className={fieldClass("consultationType")} value={form.consultationType} onChange={(e) => update("consultationType", e.target.value as ConsultationType | "")}>
          <option value="">{t("请选择", "Select")}</option>
          {DISPLAY_TYPES.map((type) => <option key={type} value={type}>{t(TYPE_LABELS[type]?.zh || type, TYPE_LABELS[type]?.en || type)}</option>)}
        </select>{error("consultationType")}
      </label>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-semibold text-[#202124]">{t("您希望讨论的决定或情况（选填）", "Decision or Situation (optional)") }</span>
        <textarea className={`${inputClass} min-h-36 resize-y`} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder={t("例如：正在考虑新市场、合伙、关键人事、接班安排，或个人重大选择。", "For example: a new market, partnership, key hire, succession issue or major personal decision.")} />
      </label>

      <div className="mt-5 flex items-start gap-3 text-xs leading-6 text-[#55534F]">
        <input {...fieldProps("consent")} id={consentId} required type="checkbox" checked={form.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#6B5A40]" />
        <div><label htmlFor={consentId}>{t("我同意启明遁甲为处理本次咨询而使用我提交的资料。", "I consent to Qimen Strategy Feng Shui using the information submitted to respond to this enquiry.")}</label>{" "}<a data-consultation-privacy="" href="/privacy" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-[#571C24] underline underline-offset-2">{t("隐私政策（英文）", "Privacy Policy")}</a></div>
      </div>

      {error("consent")}
      {formError && <div role="alert" className="mt-4 flex gap-2 border border-[#B76A65] bg-[#F7E5E2] p-3 text-sm text-[#842323]"><AlertCircle size={17} className="shrink-0" />{formError}</div>}

      <button disabled={submitting} className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-[#202124] px-6 py-4 text-sm font-semibold tracking-[0.06em] text-[#F5F2EC] hover:bg-[#34483F] disabled:opacity-60">
        {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}{t("提交私密咨询", "Submit Private Consultation")}
      </button>
      <p data-consultation-privacy-note="" className="mt-3 text-center text-xs text-[#66625C]">{t("资料保密 · 仅用于处理本次咨询", "Confidential · Used to respond to this enquiry")}</p>
    </form>
  );
}
