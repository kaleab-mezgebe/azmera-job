"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import GoogleSignInButton from "./GoogleSignInButton";
import {
  Mail,
  Lock,
  ArrowRight,
  User,
  Building2,
  Globe2,
  Zap,
  ShieldCheck,
} from "lucide-react";

export default function SignInView() {
  const { authenticateCredentials, setRole, setTab, showToast, lang } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userRole, setUserRole] = useState<"seeker" | "employer" | "admin">(() => {
    if (typeof window !== "undefined") {
      try {
        const pendingRole = window.sessionStorage.getItem("azm_signin_role");
        if (pendingRole === "employer" || pendingRole === "seeker" || pendingRole === "admin") {
          return pendingRole;
        }
      } catch {
        // ignore storage errors
      }
    }
    return "seeker";
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      window.sessionStorage.removeItem("azm_signin_role");
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleDemoPersona = async (persona: "guest" | "seeker" | "employer" | "admin") => {
    if (persona === "guest") {
      setRole("guest");
      setTab("landing");
      return;
    }
    const demoEmail =
      persona === "admin"
        ? "admin@azmerajobs.com"
        : persona === "seeker"
          ? "dawit.bekele@gmail.com"
          : "recruitment@skylighthotel.et";
    const demoPass = "azmera2026";
    setUserRole(persona);
    setEmail(demoEmail);
    setPassword(demoPass);
    setSubmitting(true);
    await authenticateCredentials(demoEmail, demoPass, persona);
    setSubmitting(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      showToast("Please enter both your email/phone and password.", "error");
      return;
    }
    setSubmitting(true);
    await authenticateCredentials(email.trim(), password, userRole);
    setSubmitting(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 py-12 theme-bg">
      <div className="w-full max-w-md rounded-3xl border p-6 sm:p-8 shadow-lg" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0A2540]/5 dark:bg-[#F59E0B]/15 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center mx-auto mb-3 border border-slate-200 dark:border-slate-700">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t(lang, "welcomeBack")}</h1>
          <p className="text-xs mt-1 text-slate-500 dark:text-slate-400">
            {t(lang, "signInSubtitle")}
          </p>
        </div>

        {/* Standard Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold mb-1" style={{ color: "var(--text)" }}>
              {t(lang, "accountIdentity")}
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
              <button
                type="button"
                onClick={() => setUserRole("seeker")}
                className={`py-2 text-xs rounded-lg transition-all font-semibold cursor-pointer ${userRole === "seeker"
                    ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                {t(lang, "jobSeeker")}
              </button>
              <button
                type="button"
                onClick={() => setUserRole("employer")}
                className={`py-2 text-xs rounded-lg transition-all font-bold cursor-pointer ${userRole === "employer"
                    ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                {t(lang, "employer")}
              </button>
              <button
                type="button"
                onClick={() => setUserRole("admin")}
                className={`py-2 text-xs rounded-lg transition-all font-bold cursor-pointer ${userRole === "admin"
                    ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                {t(lang, "adminRoleLabel")}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="signin-identifier" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
              {t(lang, "emailOrPhoneLabel")}
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                id="signin-identifier"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t(lang, "emailOrPhonePlaceholder")}
                className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="signin-password" className="text-xs font-bold text-slate-900 dark:text-white">{t(lang, "passwordLabel")}</label>
              <button
                type="button"
                onClick={() => setTab("forgot-password")}
                className="text-[11px] font-bold text-[#B45309] dark:text-[#F59E0B] hover:underline cursor-pointer"
              >
                {t(lang, "forgotPasswordQuestion")}
              </button>
            </div>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                id="signin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t(lang, "enterPasswordPlaceholder")}
                className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs" style={{ color: "var(--text-muted)" }}>
            <label htmlFor="signin-remember" className="flex items-center gap-2 cursor-pointer">
              <input
                id="signin-remember"
                name="remember"
                type="checkbox"
                defaultChecked
                className="rounded border-[#E2E8F0] text-[#0A2540] focus:ring-[#F59E0B]"
              />
              <span>{t(lang, "rememberMe")}</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm text-white bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] dark:text-[#0A2540] shadow-md shadow-[#0A2540]/20 dark:shadow-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60"
          >
            <span>{submitting ? t(lang, "signingIn") : t(lang, "signIn")}</span>
            <ArrowRight className="w-4 h-4 text-[#F59E0B] dark:text-[#0A2540]" />
          </button>
        </form>

        <GoogleSignInButton mode="signin" selectedRole={userRole} />

        {/* Demo Persona Quick Access (moved here inside Sign-In page) */}
        <div className="mt-5 p-3.5 rounded-2xl border border-[#F59E0B]/40 bg-[#0A2540] dark:bg-[#0B111B] text-white space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#F59E0B]">
              <Zap className="w-3.5 h-3.5" />
              <span>{t(lang, "demoPersonaTitle")}</span>
            </span>
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">
            {t(lang, "demoPersonaSubtitle")}
          </p>
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleDemoPersona("guest")}
              className="py-2 px-3 rounded-xl text-[11px] font-bold bg-white/10 hover:bg-[#F59E0B] hover:text-[#0A2540] text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <Globe2 className="w-3.5 h-3.5 shrink-0" />
              <span>{t(lang, "visitorRole")}</span>
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleDemoPersona("seeker")}
              className="py-2 px-3 rounded-xl text-[11px] font-bold bg-white/10 hover:bg-[#F59E0B] hover:text-[#0A2540] text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5 shrink-0" />
              <span>{t(lang, "jobSeeker")}</span>
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleDemoPersona("employer")}
              className="py-2 px-3 rounded-xl text-[11px] font-bold bg-white/10 hover:bg-[#F59E0B] hover:text-[#0A2540] text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              <span>{t(lang, "employer")}</span>
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleDemoPersona("admin")}
              className="py-2 px-3 rounded-xl text-[11px] font-bold bg-white/10 hover:bg-[#F59E0B] hover:text-[#0A2540] text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#F59E0B]" />
              <span>{t(lang, "adminRoleLabel")}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#1E334D] text-center">
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>{t(lang, "noAccountYet")} </span>
          <button
            type="button"
            onClick={() => setTab("role-selection")}
            className="text-xs font-bold text-[#B45309] dark:text-[#F59E0B] hover:underline cursor-pointer"
          >
            {t(lang, "registerNow")}
          </button>
        </div>
      </div>
    </div>
  );
}
