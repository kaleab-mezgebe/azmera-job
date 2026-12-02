export const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/azmera-job" : "");

export const getAssetUrl = (path: string): string => {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${cleanPath}`;
};

export const AZMERA_TELEGRAM_USERNAME = "Azmera_Jobs";
export const AZMERA_TELEGRAM_HANDLE = `@${AZMERA_TELEGRAM_USERNAME}`;
export const AZMERA_TELEGRAM_URL = `https://t.me/${AZMERA_TELEGRAM_USERNAME}`;

/**
 * Normalizes any legacy or missing Telegram contact handle to the centralized
 * Azmera Telegram handle (@Azmera_Jobs), preserving custom third-party handles.
 */
export function resolveAzmeraTelegramHandle(handle?: string | null): string {
  const trimmed = (handle || "").trim();
  if (!trimmed || /^@?no_iz1$/i.test(trimmed) || /^@?azmera_jobs$/i.test(trimmed)) {
    return AZMERA_TELEGRAM_HANDLE;
  }
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}

export function resolveAzmeraTelegramUrl(handle?: string | null): string {
  return `https://t.me/${resolveAzmeraTelegramHandle(handle).replace(/^@/, "")}`;
}
