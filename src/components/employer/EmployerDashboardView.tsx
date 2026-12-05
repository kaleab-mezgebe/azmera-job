"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { t, tStatus } from "@/lib/i18n";
import {
  Briefcase,
  Users,
  CalendarCheck,
  CheckCircle2,
  PlusCircle,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

export default function EmployerDashboardView() {
  const {
    company,
    jobs,
    applications,
    interviews,
    setTab,
    setEditingJob,
    selectCandidate,
    updateApplicationStatus,
    lang,
  } = useApp();

  const companyJobs = jobs.filter((j) => j.companyId === company.id);
  const activeJobs = companyJobs.filter((j) => j.status === "Active");
  const totalApplicants = companyJobs.reduce((acc, j) => acc + j.applicantCount, 0);
  const shortlistedCount = applications.filter((a) => a.status === "Shortlisted").length;
  const scheduledInterviews = interviews.filter((i) => i.status === "Scheduled");

  return (
    <div className="space-y-8 pb-20">
      {/* Welcome Banner */}
      <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={company.logo}
            alt={company.name}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shadow-xs bg-white shrink-0"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white truncate">
                {company.name}
              </h1>
              {company.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0A2540] dark:text-[#F59E0B] bg-[#EEF4FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Recruiter
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {t(lang, "employerDashboardTitle")} • {company.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap w-full sm:w-auto">
          <button
            onClick={() => setTab("billing")}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#131D2D] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>{t(lang, "billingGateways")}</span>
          </button>
          <button
            onClick={() => {
              setEditingJob(null);
              setTab("post-job");
            }}
            className="px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t(lang, "postNewVacancy")}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setTab("manage-jobs")}
          className="text-left w-full p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t(lang, "totalActiveJobs")}</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold mt-2 text-slate-900 dark:text-white tabular-nums">
            {activeJobs.length}
          </div>
          <span className="text-[11px] font-medium flex items-center gap-1 mt-1 text-slate-500 dark:text-slate-400">
            {companyJobs.length} total vacancies <ChevronRight className="w-3 h-3" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTab("applicants")}
          className="text-left w-full p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t(lang, "totalApplicants")}</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold mt-2 text-slate-900 dark:text-white tabular-nums">
            {Math.max(totalApplicants, applications.length)}
          </div>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-1 block">
            Across {companyJobs.length} {companyJobs.length === 1 ? "vacancy" : "vacancies"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTab("applicants")}
          className="text-left w-full p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t(lang, "shortlisted")}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {shortlistedCount}
          </div>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 block">
            Ready for interviews
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTab("interviews")}
          className="text-left w-full p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t(lang, "interviewsScheduled")}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {scheduledInterviews.length}
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-1 block truncate">
            {scheduledInterviews.length > 0
              ? `Next: ${scheduledInterviews[0].date} at ${scheduledInterviews[0].time}`
              : "No upcoming interviews"}
          </span>
        </button>
      </div>

      {/* Recent Applications Table */}
      <div className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              {t(lang, "recentApplications")}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latest applications received for {company.name} positions
            </p>
          </div>

          <button
            onClick={() => setTab("applicants")}
            className="text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>{t(lang, "viewAllApplicants")}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
          {applications.slice(0, 5).map((app) => (
            <div key={app.id} className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={app.candidateAvatar}
                    alt={app.candidateName}
                    className="w-10 h-10 rounded-full object-cover border border-[#F59E0B] shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                      {app.candidateName}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {app.candidateTitle}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                    app.status === "Interview"
                      ? "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                      : app.status === "Shortlisted"
                      ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                      : app.status === "Rejected"
                      ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800"
                      : "bg-[#EEF4FA] text-[#0A2540] dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {tStatus(lang, app.status)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{app.jobTitle}</span>
                <span className="shrink-0 ml-2">{app.appliedDate}</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    selectCandidate(app.candidateId);
                    setTab("applicants");
                  }}
                  className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[11px] font-bold text-slate-900 dark:text-white cursor-pointer"
                >
                  {t(lang, "viewProfile")}
                </button>
                {app.status !== "Shortlisted" && app.status !== "Interview" && (
                  <button
                    type="button"
                    onClick={() => updateApplicationStatus(app.id, "Shortlisted")}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-[11px] font-bold cursor-pointer"
                  >
                    {t(lang, "shortlist")}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-900 dark:text-white">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3.5">{t(lang, "jobSeeker")}</th>
                <th className="px-6 py-3.5">{t(lang, "jobTitle")}</th>
                <th className="px-6 py-3.5">{t(lang, "appliedOn")}</th>
                <th className="px-6 py-3.5">{t(lang, "allStatus")}</th>
                <th className="px-6 py-3.5 text-right">{t(lang, "moreTools")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {applications.slice(0, 5).map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={app.candidateAvatar}
                        alt={app.candidateName}
                        className="w-10 h-10 rounded-full object-cover border border-[#F59E0B]"
                      />
                      <div>
                        <h4 className="font-extrabold text-xs text-slate-900 dark:text-white">
                          {app.candidateName}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {app.candidateTitle}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-xs text-slate-900 dark:text-white">
                    {app.jobTitle}
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400">{app.appliedDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        app.status === "Interview"
                          ? "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                          : app.status === "Shortlisted"
                          ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                          : app.status === "Rejected"
                          ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800"
                          : "bg-[#EEF4FA] text-[#0A2540] dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {tStatus(lang, app.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          selectCandidate(app.candidateId);
                          setTab("applicants");
                        }}
                        className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[11px] font-bold text-slate-900 dark:text-white cursor-pointer"
                      >
                        {t(lang, "viewProfile")}
                      </button>
                      {app.status !== "Shortlisted" && app.status !== "Interview" && (
                        <button
                          onClick={() =>
                            updateApplicationStatus(app.id, "Shortlisted")
                          }
                          className="px-3 py-1 rounded-lg bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-[11px] font-bold cursor-pointer"
                        >
                          {t(lang, "shortlist")}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
