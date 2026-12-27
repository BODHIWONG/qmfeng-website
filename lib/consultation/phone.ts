/**
 * Normalize Singapore local numbers and explicitly international numbers
 * to an E.164-shaped value. This verifies the format, not number ownership
 * or whether a number is currently assigned/WhatsApp-enabled.
 */
export function normalizePhone(value: string): string {
  const compact = value.trim().replace(/[\s().-]/g, "");
  if (!/^\+?\d+$/.test(compact)) return "";
  let canonical: string;
  if (compact.startsWith("+")) canonical = compact;
  else if (compact.startsWith("00")) canonical = "+" + compact.slice(2);
  else if (/^[1-9]\d{7}$/.test(compact)) canonical = "+65" + compact;
  else if (/^65\d{8}$/.test(compact)) canonical = "+" + compact;
  else return "";
  if (!/^\+[1-9]\d{6,14}$/.test(canonical)) return "";
  if (canonical.startsWith("+65") && !/^\+65\d{8}$/.test(canonical)) return "";
  return canonical;
}
