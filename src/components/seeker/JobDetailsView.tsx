"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/context/AppContext";
import { apiFetchRaw } from "@/lib/api";
import { t, tCategory, tExperienceLevel, tJobType, tWorkplaceType } from "@/lib/i18n";
import { downloadDocumentOrSummary } from "@/lib/invoice";
import { formatSalaryRange } from "@/lib/validation";
import { resolveAzmeraTelegramHandle, resolveAzmeraTelegramUrl } from "@/lib/constants";
import {
  MapPin,
  Briefcase,
  Calendar,
  Clock,
  Bookmark,
  ShieldCheck,
  CheckCircle2,
  Building2,
  ArrowLeft,
  Share2,
  DollarSign,
  Users,
  ExternalLink,
  Sparkles,
  Send,
  Phone,
  Flame,
  FileText,
  Download,
  Paperclip,
  Zap,
  Flag,
} from "lucide-react";
import ApplyJobModal from "./ApplyJobModal";
import RichDocumentRenderer from "@/components/common/RichDocumentRenderer";

export default function JobDetailsView() {
  const {
    role,
    selectedJob,
    companies,
    setTab,
    toggleSaveJob,
    isJobSaved,
    hasApplied,
    jobs,
    selectJob,
    showToast,
    lang,
  } = useApp();

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [nowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!shareMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShareMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shareMenuOpen]);

  const handleOpenApplyModal = () => {
    setShareMenuOpen(false);
    if (role === "guest") {
      showToast("Please sign in or register as a Job Seeker to apply.", "info");
      setTab("signin");
      return;
    }
    setIsApplyModalOpen(true);
  };

  if (!selectedJob) {
    return (
      <div className="p-12 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">No job selected.</p>
        <button
          onClick={() => setTab("search")}
          className="mt-3 px-4 py-2 bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] rounded-xl text-xs font-bold cursor-pointer"
        >
          Back to Search
        </button>
      </div>
    );
  }

  const saved = isJobSaved(selectedJob.id);
  const applied = hasApplied(selectedJob.id);
  const jobCompany = companies.find((c) => c.id === selectedJob.companyId);
  const daysRemaining =
    selectedJob.expiresAt && nowMs
      ? Math.max(0, Math.ceil((Date.parse(selectedJob.expiresAt) - nowMs) / 86400000))
      : null;

  const handleShare = () => {
    setShareMenuOpen((prev) => !prev);
  };

  const getShareUrl = () => {
    if (typeof window === "undefined") return "https://azmerajobs.com";
    const url = new URL(window.location.href);
    url.searchParams.set("job", selectedJob.id);
    return url.toString();
  };

  const shareUrl = getShareUrl();

  const copyJobLink = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => showToast("Job link copied to clipboard!"))
        .catch(() => showToast("Job link ready to share!"));
    } else {
      showToast("Job link ready to share!");
    }
    setShareMenuOpen(false);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportReason.trim() || reportReason.trim().length < 5) {
      showToast("Please describe the issue (at least 5 characters).", "error");
      return;
    }
    setReportSubmitting(true);
    try {
      const res = await apiFetchRaw("/api/disputes", {
        method: "POST",
        body: JSON.stringify({
          reportedItem: `${selectedJob.title} (${selectedJob.companyName})`,
          category: "Vacancy Authenticity / Fee Report",
          reason: reportReason.trim(),
          severity: "High",
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        showToast(data?.error || "Could not submit report.", "error");
        return;
      }
      setReportReason("");
      setReportOpen(false);
      showToast("Report submitted securely to Azmera Trust & Safety.", "success");
    } catch {
      showToast("Network error submitting report.", "error");
    } finally {
      setReportSubmitting(false);
    }
  };

  const shareText = `${selectedJob.title} at ${selectedJob.companyName} (${selectedJob.location}) — ${selectedJob.salaryMin.toLocaleString()}–${selectedJob.salaryMax.toLocaleString()} ETB on Azmera Jobs`;

  const similarJobs = jobs
    .filter((j) => j.id !== selectedJob.id && j.category === selectedJob.category)
    .slice(0, 3);

  return (
    <div className="space-y-6 pb-20 max-w-6xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => setTab("search")}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t(lang, "backToVacancies")}</span>
      </button>

      {/* Hero Header Card */}
      <div className="bg-white dark:bg-[#131D2D] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        {jobCompany?.bannerUrl && (
          <div className="h-28 sm:h-36 w-full bg-[#0A2540] relative overflow-hidden rounded-t-2xl">
            <img
              src={jobCompany.bannerUrl}
              alt={`${selectedJob.companyName} Portal Banner`}
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-[#0A2540]/45" />
            <span className="absolute bottom-2.5 right-4 text-[10px] font-bold uppercase tracking-wider text-white/95 bg-[#0A2540]/85 px-2.5 py-1 rounded-md">
              {selectedJob.retainerCovered ? "Official Corporate Partner Portal" : selectedJob.companyName}
            </span>
          </div>
        )}
        <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <img
              src={selectedJob.companyLogo}
              alt={selectedJob.companyName}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shadow-xs bg-white"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                {selectedJob.featured && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60 px-2 py-0.5 rounded-md">
                    {t(lang, "featuredGoldBadge")}
                  </span>
                )}
                {daysRemaining !== null && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                    <Clock className="w-3 h-3" />
                    {daysRemaining}d left
                  </span>
                )}
                <span className="font-semibold text-sm text-slate-600 dark:text-slate-300">
                  {selectedJob.companyName}
                </span>
                {selectedJob.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A2540] dark:text-[#F59E0B] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t(lang, "verifiedEmployer")}
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {selectedJob.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                  {selectedJob.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                  {tJobType(lang, selectedJob.type)} ({tWorkplaceType(lang, selectedJob.workplaceType)})
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                  {selectedJob.postedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 self-start shrink-0 relative">
            <div className="relative">
              <button
                type="button"
                onClick={handleShare}
                className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                title="Share job"
                aria-label="Share job"
                aria-expanded={shareMenuOpen}
              >
                <Share2 className="w-4 h-4" />
              </button>

              {shareMenuOpen && (() => {
                const shareChannels = [
                  {
                    label: "Telegram",
                    href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
                    hoverClass: "hover:bg-[#0088cc]/10 hover:text-[#0088cc]",
                  },
                  {
                    label: "WhatsApp",
                    href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
                    hoverClass: "hover:bg-[#25D366]/10 hover:text-[#25D366]",
                  },
                  {
                    label: "LinkedIn",
                    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
                    hoverClass: "hover:bg-[#0A66C2]/10 hover:text-[#0A66C2]",
                  },
                  {
                    label: "Facebook",
                    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                    hoverClass: "hover:bg-[#1877F2]/10 hover:text-[#1877F2]",
                  },
                ];

                const renderShareMenuBody = (mobileSheet: boolean) => (
                  <>
                    <div className="px-2.5 py-1 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-slate-400">
                      <span>Share Opportunity</span>
                      {mobileSheet && (
                        <button
                          type="button"
                          onClick={() => setShareMenuOpen(false)}
                          className="px-2 py-0.5 rounded-lg text-[11px] font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          Close
                        </button>
                      )}
                    </div>
                    {shareChannels.map((ch) => (
                      <a
                        key={ch.label}
                        href={ch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setShareMenuOpen(false)}
                        className={`block px-3 ${mobileSheet ? "py-2.5" : "py-2"} rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 ${ch.hoverClass} transition-colors`}
                      >
                        {ch.label}
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={copyJobLink}
                      className={`w-full text-left px-3 ${mobileSheet ? "py-2.5" : "py-2"} rounded-xl text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer`}
                    >
                      Copy Job Link
                    </button>
                  </>
                );

                return (
                  <>
                    <div className="hidden sm:block sm:absolute sm:right-0 sm:top-full sm:mt-2 sm:w-56 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] p-2 z-[70] space-y-1">
                      {renderShareMenuBody(false)}
                    </div>
                    {typeof document !== "undefined" &&
                      createPortal(
                        <div
                          className="sm:hidden fixed inset-0 z-[80] flex items-end justify-center p-4 pb-24 bg-black/45"
                          role="dialog"
                          aria-modal="true"
                          aria-label="Share opportunity"
                        >
                          <div
                            className="fixed inset-0"
                            onClick={() => setShareMenuOpen(false)}
                            aria-hidden="true"
                          />
                          <div className="relative w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] p-3 space-y-1">
                            {renderShareMenuBody(true)}
                          </div>
                        </div>,
                        document.body
                      )}
                  </>
                );
              })()}
            </div>

            <button
              type="button"
              onClick={() => toggleSaveJob(selectedJob.id)}
              className={`p-3 rounded-2xl border transition-colors cursor-pointer ${
                saved
                  ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-[#D97706]"
                  : "border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
              title={saved ? "Saved" : "Save Job"}
              aria-label={saved ? "Remove saved job" : "Save job"}
            >
              <Bookmark className={`w-4 h-4 ${saved ? "fill-[#F59E0B] text-[#F59E0B]" : ""}`} />
            </button>

            {applied ? (
              <button
                disabled
                className="px-6 py-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold flex items-center gap-1.5 cursor-default"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t(lang, "applicationSubmitted")}</span>
              </button>
            ) : (
              <button
                onClick={handleOpenApplyModal}
                className="px-6 py-3 rounded-2xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold shadow-md shadow-[#0A2540]/20 transition-all cursor-pointer hover:scale-[1.02]"
              >
                {t(lang, "applyForPosition")}
              </button>
            )}
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">
              {t(lang, "monthlyCompensation")}
            </span>
            <span className="text-sm font-extrabold text-[#0A2540] dark:text-[#F59E0B]">
              {formatSalaryRange(selectedJob.salaryMin, selectedJob.salaryMax, selectedJob.salaryCurrency || "ETB")}
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">
              {t(lang, "experienceLevel")}
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {tExperienceLevel(lang, selectedJob.experienceLevel)}
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">
              {t(lang, "applicationDeadline")}
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {selectedJob.deadline}
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">
              {t(lang, "applicantsSoFar")}
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {selectedJob.applicantCount}
            </span>
          </div>
        </div>

        {/* Badges for Openings, Working Hours or Circular */}
        {(selectedJob.openingsCount || selectedJob.workingHours || selectedJob.sourceCircular) && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {selectedJob.openingsCount && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-900/60">
                <Flame className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                {selectedJob.openingsCount} {t(lang, "vacanciesAvailable")}
              </span>
            )}
            {selectedJob.workingHours && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-[#EEF4FA] dark:bg-slate-800 text-[#0A2540] dark:text-[#F59E0B] border border-slate-200 dark:border-slate-700">
                <Clock className="w-3.5 h-3.5" />
                {selectedJob.workingHours}
              </span>
            )}
            {selectedJob.sourceCircular && (
              /^https?:\/\//i.test(selectedJob.sourceCircular) ? (
                <a
                  href={selectedJob.sourceCircular}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-[#0A2540] text-white hover:bg-[#07192C] dark:bg-[#F59E0B] dark:text-[#0A2540] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t(lang, "applyOfficialPortal")}</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Source: {selectedJob.sourceCircular}</span>
                </span>
              )
            )}
          </div>
        )}

        {/* Direct Fast-Track Apply Card */}
        {selectedJob.directAgentApply && (
          <div className="bg-slate-50 dark:bg-[#111927] border border-slate-200 dark:border-slate-700 p-5 rounded-2xl space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-[#D97706] dark:text-[#F59E0B] border border-amber-200/70 dark:border-amber-800/50 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {t(lang, "directFastTrackTitle")}
                  </h3>
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-800 px-2.5 py-0.5 rounded-md">
                    {t(lang, "directApplyBadge")}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(lang, "directFastTrackDesc")}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={resolveAzmeraTelegramUrl(selectedJob.directTelegramHandle)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] font-semibold text-xs transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{t(lang, "applyViaTelegramLabel")} ({resolveAzmeraTelegramHandle(selectedJob.directTelegramHandle)})</span>
              </a>

              <a
                href={`tel:${selectedJob.directContactPhone || "+251911000000"}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-semibold text-xs border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-slate-500 dark:text-slate-300" />
                <span>{t(lang, "callDirectlyLabel")} {selectedJob.directContactPhone || "+251 91 100 0000"}</span>
              </a>
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Main Details Grid: Content + Company Aside */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Description, Responsibilities, Requirements */}
        <div className="lg:col-span-2 space-y-6">
          {/* Promotional Flyer Banner if available (like TDRF circular flyer) */}
          {selectedJob.flyerImage && (
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md relative group bg-black">
              <img
                src={selectedJob.flyerImage}
                alt={`${selectedJob.title} Circular`}
                className="w-full h-auto object-cover max-h-96 opacity-95 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute bottom-3 left-3 bg-[#0A2540]/90 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg border border-white/10 backdrop-blur-xs">
                <FileText className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{t(lang, "officialCircular")}</span>
              </div>
            </div>
          )}

          {/* About the Role */}
          <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-[#E2E8F0] dark:border-slate-800 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0A1C2E] dark:text-white">{t(lang, "roleOverview")}</h2>
            <RichDocumentRenderer content={selectedJob.description} />

            {/* Responsibilities */}
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-[#0A1C2E] dark:text-white">{t(lang, "keyResponsibilities")}</h3>
              <ul className="space-y-2.5">
                {selectedJob.responsibilities.map((resp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-[#0A1C2E] dark:text-slate-300 leading-relaxed"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0A2540] dark:bg-[#F59E0B] mt-1.5 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Qualifications */}
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-[#0A1C2E] dark:text-white">
                {t(lang, "qualifications")}
              </h3>
              <ul className="space-y-2.5">
                {selectedJob.qualifications.map((qual, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-[#0A1C2E] dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] mt-0.5 shrink-0" />
                    <span>{qual}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{t(lang, "skills")}</h3>
              <div className="flex flex-wrap gap-2">
                {selectedJob.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Official Attached Circulars & Downloadable Documents Shelf */}
          {selectedJob.attachments && selectedJob.attachments.length > 0 && (
            <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-[#E2E8F0] dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#EEF4FA] dark:bg-slate-800 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center font-bold">
                    <Paperclip className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Official Circulars &amp; Downloadable Documents
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Official specifications, terms of reference, and candidate forms
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0A2540] dark:text-[#FBBF24] bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                  {selectedJob.attachments.length} Document{selectedJob.attachments.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {selectedJob.attachments.map((file) => (
                  <div
                    key={file.id}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100/80 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3 truncate">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center font-black text-xs text-[#0A2540] dark:text-[#F59E0B] shrink-0 shadow-2xs">
                        {file.type.toUpperCase()}
                      </div>
                      <div className="truncate">
                        <span className="text-xs font-bold text-slate-900 dark:text-white block truncate group-hover:text-[#F59E0B] transition-colors">
                          {file.name}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {file.size} • Verified Circular File
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const summary = [
                          `AZMERA JOBS — OFFICIAL VACANCY CIRCULAR`,
                          `Document: ${file.name}`,
                          `Position: ${selectedJob.title}`,
                          `Organization: ${selectedJob.companyName}`,
                          `Location: ${selectedJob.location} (${selectedJob.workplaceType})`,
                          `Deadline: ${selectedJob.deadline}`,
                          ``,
                          `DESCRIPTION`,
                          selectedJob.description,
                          ``,
                          `RESPONSIBILITIES`,
                          ...selectedJob.responsibilities.map((r) => `- ${r}`),
                          ``,
                          `QUALIFICATIONS`,
                          ...selectedJob.qualifications.map((q) => `- ${q}`),
                        ].join("\n");
                        downloadDocumentOrSummary(file.name, summary, file.url);
                        showToast(`Downloaded ${file.name}!`, "success");
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold flex items-center gap-1.5 shadow-xs transition-transform hover:scale-105 shrink-0 ml-2 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#F59E0B] dark:text-[#0A2540]" />
                      <span>Download</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Apply Card */}
          <div className="bg-[#0A2540] dark:bg-[#131D2D] p-6 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200 dark:border-slate-700">
            <div>
              <h3 className="text-base font-extrabold">Ready to take the next step?</h3>
              <p className="text-xs text-slate-200 mt-1">
                Apply now with your Azmera profile and verified CV.
              </p>
            </div>
            {applied ? (
              <span className="px-5 py-2.5 bg-white/20 text-white font-bold text-xs rounded-xl">
                Already Applied
              </span>
            ) : (
              <button
                onClick={handleOpenApplyModal}
                className="px-5 py-2.5 bg-[#F59E0B] hover:bg-[#D97706] text-[#0A2540] font-black text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                {t(lang, "applyNow")}
              </button>
            )}
          </div>
        </div>

        {/* Right 1 Col: Company Profile & Similar Jobs */}
        <div className="space-y-6">
          {/* Company Card */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={selectedJob.companyLogo}
                alt={selectedJob.companyName}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 bg-white"
              />
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {selectedJob.companyName}
                </h3>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {tCategory(lang, selectedJob.category)}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Leading Ethiopian institution committed to digital innovation, local
              employment creation, and operational excellence.
            </p>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">{t(lang, "experienceLevel")}:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{tExperienceLevel(lang, selectedJob.experienceLevel)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">{t(lang, "employmentType")}:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{tWorkplaceType(lang, selectedJob.workplaceType)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">{t(lang, "verificationStandards")}:</span>
                <span className="text-[#0A2540] dark:text-sky-300 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> {t(lang, "verifiedBadgeText")}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              {!reportOpen ? (
                <button
                  type="button"
                  onClick={() => {
                    if (role === "guest") {
                      showToast("Please sign in to report a listing issue.", "info");
                      setTab("signin");
                      return;
                    }
                    setReportOpen(true);
                  }}
                  className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Report suspicious vacancy or fee demand</span>
                </button>
              ) : (
                <form onSubmit={handleSubmitReport} className="space-y-2 text-xs">
                  <label htmlFor="report-vacancy-reason" className="font-bold text-slate-800 dark:text-slate-200 block">
                    Report Issue to Azmera Admin
                  </label>
                  <textarea
                    id="report-vacancy-reason"
                    rows={3}
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    placeholder="Describe any fee demand, misleading salary, or scam concern..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReportOpen(false)}
                      className="px-2.5 py-1 text-slate-500 font-semibold cursor-pointer"
                    >
                      {t(lang, "cancel")}
                    </button>
                    <button
                      type="submit"
                      disabled={reportSubmitting}
                      className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer disabled:opacity-60"
                    >
                      {reportSubmitting ? "Sending..." : "Submit Report"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Similar Openings */}
          {similarJobs.length > 0 && (
            <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {t(lang, "similarJobs")}
              </h3>
              <div className="space-y-3">
                {similarJobs.map((sim) => (
                  <button
                    type="button"
                    key={sim.id}
                    onClick={() => selectJob(sim.id)}
                    className="w-full text-left p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                  >
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {sim.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{sim.companyName}</p>
                    <span className="text-[11px] font-extrabold text-[#0A2540] dark:text-[#F59E0B] mt-1 block">
                      {formatSalaryRange(sim.salaryMin, sim.salaryMax, sim.salaryCurrency || "ETB")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Apply Modal */}
      {isApplyModalOpen && (
        <ApplyJobModal
          job={selectedJob}
          onClose={() => setIsApplyModalOpen(false)}
        />
      )}
    </div>
  );
}
