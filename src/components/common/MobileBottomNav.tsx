"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import {
  LayoutDashboard, Search, FileCheck2, Bookmark, User,
  Briefcase, Users, PlusCircle, Building2, LogIn, Home,
  ShieldCheck, CheckCircle2, CreditCard,
} from "lucide-react";

export default function MobileBottomNav() {
  const { role, tab, setTab, lang, savedJobIds, applications } = useApp();

  const tabClass = (active: boolean) =>
    `relative flex-1 min-w-0 flex flex-col items-center py-1.5 px-1 rounded-xl text-[10px] transition-colors cursor-pointer ${
      active
        ? "bg-[#0A2540]/10 dark:bg-[#F59E0B]/15 text-[#0A2540] dark:text-[#F59E0B] font-bold"
        : "font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
    }`;

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-2 pt-1.5 pb-safe flex items-center justify-around gap-1 shadow-lg"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      {role === "admin" ? (
        <>
          <button onClick={() => setTab("admin-dashboard")} className={tabClass(tab === "admin-dashboard")}>
            <LayoutDashboard className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "adminConsole")}</span>
          </button>
          <button onClick={() => setTab("admin-approvals")} className={tabClass(tab === "admin-approvals")}>
            <CheckCircle2 className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "jobApprovals")}</span>
          </button>
          <button onClick={() => setTab("admin-payments")} className={tabClass(tab === "admin-payments")}>
            <CreditCard className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "paymentAudit")}</span>
          </button>
          <button onClick={() => setTab("admin-companies")} className={tabClass(tab === "admin-companies")}>
            <ShieldCheck className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "companies")}</span>
          </button>
          <button onClick={() => setTab("admin-talent")} className={tabClass(tab === "admin-talent")}>
            <Users className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "findTalent")}</span>
          </button>
        </>
      ) : role === "seeker" ? (
        <>
          <button onClick={() => setTab("dashboard")} className={tabClass(tab === "dashboard")}>
            <LayoutDashboard className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "dashboard")}</span>
          </button>
          <button onClick={() => setTab("search")} className={tabClass(tab === "search" || tab === "job-details")}>
            <Search className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "explore")}</span>
          </button>
          <button onClick={() => setTab("applications")} className={tabClass(tab === "applications")}>
            <FileCheck2 className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "applications")}</span>
            {applications.length > 0 && (
              <span className="absolute top-0.5 right-1.5 w-4 h-4 bg-[#F59E0B] text-[#0A2540] rounded-full text-[9px] flex items-center justify-center font-black">
                {applications.length}
              </span>
            )}
          </button>
          <button onClick={() => setTab("saved")} className={tabClass(tab === "saved")}>
            <Bookmark className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "saved")}</span>
            {savedJobIds.length > 0 && (
              <span className="absolute top-0.5 right-1.5 w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-black bg-[#F59E0B] text-[#0A2540]">
                {savedJobIds.length}
              </span>
            )}
          </button>
          <button onClick={() => setTab("profile")} className={tabClass(tab === "profile")}>
            <User className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "myProfile")}</span>
          </button>
        </>
      ) : role === "employer" ? (
        <>
          <button onClick={() => setTab("employer-dashboard")} className={tabClass(tab === "employer-dashboard")}>
            <LayoutDashboard className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "dashboard")}</span>
          </button>
          <button onClick={() => setTab("manage-jobs")} className={tabClass(tab === "manage-jobs")}>
            <Briefcase className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "manageJobs")}</span>
          </button>
          <div className="flex-1 min-w-0 flex justify-center">
            <button
              onClick={() => setTab("post-job")}
              className="-mt-5 bg-[#F59E0B] text-[#0A2540] p-3 rounded-full shadow-xl hover:bg-[#D97706] flex items-center justify-center border-2 border-white dark:border-[#111F33] shrink-0 cursor-pointer"
              title={t(lang, "postJob")}
            >
              <PlusCircle className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>
          <button onClick={() => setTab("applicants")} className={tabClass(tab === "applicants")}>
            <Users className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "applicants")}</span>
          </button>
          <button onClick={() => setTab("company-profile")} className={tabClass(tab === "company-profile")}>
            <Building2 className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "companyProfile")}</span>
          </button>
        </>
      ) : (
        <>
          <button onClick={() => setTab("landing")} className={tabClass(tab === "landing")}>
            <Home className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "home")}</span>
          </button>
          <button onClick={() => setTab("search")} className={tabClass(tab === "search" || tab === "job-details")}>
            <Search className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "exploreJobs")}</span>
          </button>
          <button
            onClick={() => setTab("signin")}
            className={tabClass(tab === "signin" || tab === "forgot-password")}
          >
            <LogIn className="w-5 h-5 mb-0.5 shrink-0" />
            <span className="truncate max-w-full">{t(lang, "signIn")}</span>
          </button>
          <button
            onClick={() => setTab("role-selection")}
            className="bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] px-3 py-1.5 rounded-xl text-xs font-bold border border-[#F59E0B]/40 shadow-sm cursor-pointer shrink-0"
          >
            {t(lang, "register")}
          </button>
        </>
      )}
    </nav>
  );
}
