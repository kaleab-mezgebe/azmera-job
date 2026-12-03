export function isValidEmail(raw: string): boolean {
  const email = raw.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidEthiopianPhone(raw: string): boolean {
  const digits = raw.replace(/[\s()-]/g, "");
  return /^(?:\+?251[97]\d{8}|0[97]\d{8}|\+?\d{9,15})$/.test(digits);
}

export function isValidUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function normalizeMeetingUrl(raw?: string, allowGoogleMeetCode = false): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) {
    return isValidUrl(trimmed) ? trimmed : "";
  }
  if (/^(?:meet\.google\.com|meet\.jit\.si|8x8\.vc|(?:[a-z0-9-]+\.)?zoom\.us|teams\.microsoft\.com)\//i.test(trimmed)) {
    const candidate = `https://${trimmed}`;
    return isValidUrl(candidate) ? candidate : "";
  }
  if (allowGoogleMeetCode && /^[a-z]{3}-[a-z]{4}-[a-z]{3}$/i.test(trimmed)) {
    return `https://meet.google.com/${trimmed.toLowerCase()}`;
  }
  return "";
}

export function isTodayOrFutureDate(dateStr: string): boolean {
  const trimmed = dateStr.trim();
  if (!trimmed) return false;
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? new Date(`${trimmed}T23:59:59`)
    : new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return false;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return parsed.getTime() >= startOfToday.getTime();
}

export function getApiErrorMessage(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const obj = data as { error?: unknown; message?: unknown };
  if (typeof obj.error === "string" && obj.error.trim()) return obj.error;
  if (Array.isArray(obj.message) && obj.message.length > 0) {
    return String(obj.message[0]);
  }
  if (typeof obj.message === "string" && obj.message.trim()) return obj.message;
  return fallback;
}

export function formatSalaryRange(min: number, max: number, currency = "ETB"): string {
  if (!min && !max) return "Negotiable (ብስምምዕ)";
  if (min === max) return `${min.toLocaleString()} ${currency}`;
  if (!min && max) return `Up to ${max.toLocaleString()} ${currency}`;
  return `${min.toLocaleString()} - ${max.toLocaleString()} ${currency}`;
}
