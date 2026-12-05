"use client";

import React, { useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";
import { apiFetchRaw } from "@/lib/api";
import { t } from "@/lib/i18n";

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    auto_select?: boolean;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      theme?: "outline" | "filled_blue" | "filled_black";
      size?: "large" | "medium" | "small";
      text?: "signin_with" | "signup_with" | "continue_with" | "signin";
      shape?: "rectangular" | "pill" | "circle" | "square";
      width?: number;
      logo_alignment?: "left" | "center";
    }
  ) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: GoogleAccountsId;
      };
    };
  }
}

let cachedClientId: string | null | undefined = undefined;
let providerFetchPromise: Promise<string | null> | null = null;

async function resolveGoogleClientId(): Promise<string | null> {
  const envId = (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "").trim();
  if (envId) return envId;
  if (cachedClientId !== undefined) return cachedClientId;
  if (!providerFetchPromise) {
    providerFetchPromise = (async () => {
      try {
        const res = await apiFetchRaw("/api/auth/providers");
        if (!res.ok) {
          cachedClientId = null;
          return null;
        }
        const data = (await res.json()) as { googleEnabled?: boolean; googleClientId?: string | null };
        cachedClientId = data?.googleEnabled && data.googleClientId ? data.googleClientId : null;
        return cachedClientId;
      } catch {
        cachedClientId = null;
        return null;
      }
    })();
  }
  return providerFetchPromise;
}

function loadGoogleIdentityScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.google?.accounts?.id) return Promise.resolve(true);

  const existing = document.querySelector<HTMLScriptElement>(
    'script[src="https://accounts.google.com/gsi/client"]'
  );
  if (existing) {
    return new Promise((resolve) => {
      existing.addEventListener("load", () => resolve(Boolean(window.google?.accounts?.id)), {
        once: true,
      });
      existing.addEventListener("error", () => resolve(false), { once: true });
      setTimeout(() => resolve(Boolean(window.google?.accounts?.id)), 2500);
    });
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(Boolean(window.google?.accounts?.id));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}

interface GoogleSignInButtonProps {
  mode: "signin" | "signup";
  selectedRole: "seeker" | "employer" | "admin";
  companyName?: string;
  location?: string;
}

export default function GoogleSignInButton({
  mode,
  selectedRole,
  companyName,
  location,
}: GoogleSignInButtonProps) {
  const { authenticateWithGoogle, showToast, theme, lang } = useApp();
  const [clientId, setClientId] = useState<string | null>(null);
  const [gsiReady, setGsiReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const btnContainerRef = useRef<HTMLDivElement>(null);

  const latestPropsRef = useRef({ selectedRole, companyName, location });

  useEffect(() => {
    latestPropsRef.current = { selectedRole, companyName, location };
  }, [selectedRole, companyName, location]);

  useEffect(() => {
    let active = true;
    void (async () => {
      const id = await resolveGoogleClientId();
      if (!active || !id) return;
      setClientId(id);
      const loaded = await loadGoogleIdentityScript();
      if (!active || !loaded || !window.google?.accounts?.id || !btnContainerRef.current) return;

      window.google.accounts.id.initialize({
        client_id: id,
        callback: async (response) => {
          if (!response?.credential) {
            showToast("Google sign-in did not return a credential.", "error");
            return;
          }
          const latest = latestPropsRef.current;
          setSubmitting(true);
          await authenticateWithGoogle(response.credential, {
            role: latest.selectedRole,
            companyName: latest.companyName,
            location: latest.location,
          });
          setSubmitting(false);
        },
      });

      const containerWidth = btnContainerRef.current.clientWidth || 320;
      btnContainerRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(btnContainerRef.current, {
        theme: theme === "dark" ? "filled_black" : "outline",
        size: "large",
        text: mode === "signup" ? "signup_with" : "continue_with",
        shape: "rectangular",
        width: Math.min(360, Math.max(240, containerWidth)),
        logo_alignment: "center",
      });
      setGsiReady(true);
    })();
    return () => {
      active = false;
    };
  }, [authenticateWithGoogle, mode, showToast, theme]);

  const handleFallbackClick = () => {
    if (!clientId) {
      showToast(
        "Set GOOGLE_CLIENT_ID in backend environment variables to activate live Google OAuth.",
        "info"
      );
      return;
    }
    showToast("Loading Google Sign-In popup...", "info");
  };

  return (
    <div className="space-y-2">
      <div className="relative flex items-center py-1">
        <div className="flex-1 border-t border-slate-200 dark:border-slate-700" />
        <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          {t(lang, "orDivider")}
        </span>
        <div className="flex-1 border-t border-slate-200 dark:border-slate-700" />
      </div>

      {/* Rendered official Google Identity button when GOOGLE_CLIENT_ID is configured */}
      <div
        ref={btnContainerRef}
        className={`w-full flex justify-center overflow-hidden ${gsiReady ? "min-h-[44px]" : "hidden"}`}
      />

      {/* Fallback button while loading or if GOOGLE_CLIENT_ID is not yet configured on server */}
      {!gsiReady && (
        <button
          type="button"
          disabled={submitting}
          onClick={handleFallbackClick}
          className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.14H1.05v3.14C3.09 21.19 7.26 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.03 14.01c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.25H1.05C.38 7.59 0 9.1 0 10.7s.38 3.11 1.05 4.45l3.98-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.26 0 3.09 2.81 1.05 6.85l3.98 3.14C6.01 6.94 8.76 4.75 12 4.75Z"
            />
          </svg>
          <span>{submitting ? t(lang, "connectingGoogle") : t(lang, "continueWithGoogle")}</span>
        </button>
      )}
    </div>
  );
}
