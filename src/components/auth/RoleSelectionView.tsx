"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import {
  User,
  Building2,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  Sparkles,
  ShieldCheck,
  Search,
} from "lucide-react";

export default function RoleSelectionView() {
  const { setTab, lang } = useApp();
  const [selected, setSelected] = useState<"seeker" | "employer">("seeker");

  const handleContinue = () => {
    // Preserve selected role cleanly until account registration completes (do not mutate auth role as guest)
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("azm_register_role", selected);
    }
    setTab("register");
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 py-12 theme-bg">
      <div className="w-full max-w-2xl rounded-3xl border p-6 sm:p-10 shadow-lg" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        {/* Header */}
        <div className="text-center max-w-md mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A2540]/5 dark:bg-[#F59E0B]/10 text-[#0A2540] dark:text-[#FBBF24] border border-[#0A2540]/15 dark:border-[#F59E0B]/30 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>{t(lang, "joinAzmera")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {t(lang, "selectAccountType")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            {t(lang, "selectAccountSub")}
          </p>
        </div>

        {/* The Two Role Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          {/* Option 1: Job Seeker */}
          <button
            type="button"
            aria-pressed={selected === "seeker"}
            onClick={() => setSelected("seeker")}
            className={`text-left w-full p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative bg-white dark:bg-[#131D2D] ${
              selected === "seeker"
                ? "border-[#0A2540] dark:border-[#F59E0B] shadow-xl shadow-[#0A2540]/8 dark:shadow-black/50 ring-4 ring-[#0A2540]/5 dark:ring-[#F59E0B]/15"
                : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 opacity-85 hover:opacity-100"
            }`}
          >
            {selected === "seeker" && (
              <span className="absolute -top-3 right-6 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0A2540] text-white dark:bg-[#F59E0B] dark:text-[#0A2540] shadow-xs">
                {t(lang, "selectedBadge")}
              </span>
            )}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    selected === "seeker"
                      ? "bg-[#0A2540] text-[#F59E0B] shadow-md shadow-[#0A2540]/20"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                  }`}
                >
                  <User className="w-6 h-6" />
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    selected === "seeker"
                      ? "border-[#0A2540] dark:border-[#F59E0B] bg-[#0A2540] dark:bg-[#F59E0B]"
                      : "border-slate-300 dark:border-slate-600 bg-transparent"
                  }`}
                >
                  {selected === "seeker" && (
                    <div className="w-2 h-2 rounded-full bg-white dark:bg-[#0A2540]" />
                  )}
                </div>
              </div>

              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {t(lang, "lookingForJob")}
              </h3>
              <p className="text-xs mt-1.5 leading-relaxed text-slate-500 dark:text-slate-400">
                {t(lang, "seekerCardDesc")}
              </p>

              <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {[
                  t(lang, "seekerPerk1"),
                  t(lang, "seekerPerk2"),
                  t(lang, "seekerPerk3"),
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-[11px] font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </button>

          {/* Option 2: Employer */}
          <button
            type="button"
            aria-pressed={selected === "employer"}
            onClick={() => setSelected("employer")}
            className={`text-left w-full p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative bg-white dark:bg-[#131D2D] ${
              selected === "employer"
                ? "border-[#0A2540] dark:border-[#F59E0B] shadow-xl shadow-[#0A2540]/8 dark:shadow-black/50 ring-4 ring-[#0A2540]/5 dark:ring-[#F59E0B]/15"
                : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 opacity-85 hover:opacity-100"
            }`}
          >
            {selected === "employer" && (
              <span className="absolute -top-3 right-6 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0A2540] text-white dark:bg-[#F59E0B] dark:text-[#0A2540] shadow-xs">
                {t(lang, "selectedBadge")}
              </span>
            )}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    selected === "employer"
                      ? "bg-[#0A2540] text-[#F59E0B] shadow-md shadow-[#0A2540]/20"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                  }`}
                >
                  <Building2 className="w-6 h-6" />
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    selected === "employer"
                      ? "border-[#0A2540] dark:border-[#F59E0B] bg-[#0A2540] dark:bg-[#F59E0B]"
                      : "border-slate-300 dark:border-slate-600 bg-transparent"
                  }`}
                >
                  {selected === "employer" && (
                    <div className="w-2 h-2 rounded-full bg-white dark:bg-[#0A2540]" />
                  )}
                </div>
              </div>

              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {t(lang, "hiringTalent")}
              </h3>
              <p className="text-xs mt-1.5 leading-relaxed text-slate-500 dark:text-slate-400">
                {t(lang, "employerCardDesc")}
              </p>

              <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {[
                  t(lang, "employerPerk1"),
                  t(lang, "employerPerk2"),
                  t(lang, "employerPerk3"),
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-[11px] font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </button>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleContinue}
            className="w-full py-4 px-6 rounded-2xl font-black text-sm text-white bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] dark:text-[#0A2540] shadow-lg shadow-[#0A2540]/20 dark:shadow-[#F59E0B]/20 flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.01]"
          >
            <span>{t(lang, "continueBtn")} ({selected === "seeker" ? t(lang, "jobSeeker") : t(lang, "employer")})</span>
            <ArrowRight className="w-4 h-4 text-[#F59E0B] dark:text-[#0A2540]" />
          </button>

          <div className="text-center">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{t(lang, "alreadyHaveAccount")} </span>
            <button
              type="button"
              onClick={() => setTab("signin")}
              className="text-xs font-bold text-[#B45309] dark:text-[#F59E0B] hover:underline cursor-pointer"
            >
              {t(lang, "signIn")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
