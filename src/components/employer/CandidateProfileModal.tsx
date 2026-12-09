"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { t, tStatus } from "@/lib/i18n";
import { Candidate, Application } from "@/types";
import { downloadDocumentOrSummary } from "@/lib/invoice";
import { isCandidatePremiumActive } from "@/lib/matching";
import ModalPortal from "@/components/common/ModalPortal";
import {
  X,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  FileText,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Download,
  Video,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface CandidateProfileModalProps {
  candidate: Candidate;
  application?: Application;
  onClose: () => void;
  onScheduleInterview?: (cand: Candidate) => void;
}

export default function CandidateProfileModal({
  candidate,
  application,
  onClose,
  onScheduleInterview,
}: CandidateProfileModalProps) {
  const { updateApplicationStatus, showToast, openPaymentModal, lang } = useApp();
  const [isHiredOrUnlocked, setIsHiredOrUnlocked] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <ModalPortal>
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="candidate-profile-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between sticky top-0 bg-white dark:bg-[#131D2D] z-10">
          <div className="flex items-center gap-4">
            <img
              src={candidate.avatar}
              alt={candidate.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#0A2540] dark:border-[#F59E0B]"
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="candidate-profile-modal-title" className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {candidate.name}
                </h2>
                {isCandidatePremiumActive(candidate) && (
                  <span className="px-2 py-0.5 rounded bg-[#F59E0B] text-[#0A2540] text-[9px] font-black uppercase tracking-wider">
                    Priority
                  </span>
                )}
                {application && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      application.status === "Shortlisted"
                        ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                        : application.status === "Interview"
                        ? "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                        : "bg-[#EEF4FA] text-[#0A2540] dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {tStatus(lang, application.status)}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-[#0A2540] dark:text-[#F59E0B]">{candidate.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                {candidate.location} • {candidate.experienceYears} Years Exp.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t(lang, "closeModal")}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Quick Actions Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex flex-wrap items-center gap-2">
              {onScheduleInterview && (
                <button
                  type="button"
                  onClick={() => {
                    onScheduleInterview(candidate);
                  }}
                  className="px-3.5 py-2 bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>{t(lang, "schedule")}</span>
                </button>
              )}

              {/* Direct Hire / Placement Monetization Button */}
              <button
                type="button"
                onClick={() => {
                  if (isHiredOrUnlocked) {
                    showToast(`${candidate.name} is already marked as hired.`);
                    return;
                  }
                  openPaymentModal({
                    amount: 2000,
                    purpose: "talent_unlock",
                    purposeLabel: `Direct Talent Placement (${candidate.name})`,
                    title: `Hire ${candidate.name} (Direct Placement)`,
                    description: `Settle placement fee via Chapa or bank transfer for direct onboarding.`,
                    metadata: {
                      candidateId: candidate.id,
                      candidateName: candidate.name,
                    },
                    onSuccess: () => {
                      setIsHiredOrUnlocked(true);
                      if (application) {
                        updateApplicationStatus(application.id, "Hired", "Hired via Azmera Fast-Track Placement.");
                      }
                    },
                  });
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isHiredOrUnlocked
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] shadow-xs"
                }`}
              >
                {isHiredOrUnlocked ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Hired • Verified</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-current shrink-0" />
                    <span>Direct Hire (2,000 ETB)</span>
                  </>
                )}
              </button>

              {application && application.status !== "Shortlisted" && (
                <button
                  type="button"
                  onClick={() => {
                    updateApplicationStatus(application.id, "Shortlisted");
                    showToast(`${candidate.name} shortlisted!`);
                  }}
                  className="px-3.5 py-2 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-600 hover:text-white text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  {t(lang, "shortlist")}
                </button>
              )}

              {application && application.status !== "Rejected" && (
                <button
                  type="button"
                  onClick={() => {
                    updateApplicationStatus(application.id, "Rejected");
                    showToast(`${candidate.name} marked as rejected.`);
                  }}
                  className="px-3.5 py-2 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Reject
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                const summary = [
                  `AZMERA JOBS — CANDIDATE PROFILE & CV`,
                  `Name: ${candidate.name}`,
                  `Title: ${candidate.title}`,
                  `Location: ${candidate.location}`,
                  `Email: ${candidate.email} | Phone: ${candidate.phone}`,
                  `Skills: ${candidate.skills.join(", ")}`,
                  `\nBIO\n${candidate.bio}`,
                ].join("\n");
                const matchedUrl =
                  application?.cvUrl ||
                  candidate.cvList?.find((c) => c.name === (application?.cvFileName || candidate.cvFileName))?.url ||
                  candidate.cvList?.[0]?.url;
                downloadDocumentOrSummary(
                  application?.cvFileName || candidate.cvFileName || `${candidate.name}_CV.pdf`,
                  summary,
                  matchedUrl
                );
                showToast(`Downloaded ${candidate.cvFileName}!`, "success");
              }}
              className="px-3.5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
              <span>Download CV</span>
            </button>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2 min-w-0">
              <Mail className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
              <span className="font-semibold text-slate-900 dark:text-white truncate">{candidate.email}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2 min-w-0">
              <Phone className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
              <span className="font-semibold text-slate-900 dark:text-white truncate">{candidate.phone}</span>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Professional Summary
            </h3>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {candidate.bio}
            </p>
          </div>

          {/* Work Experience */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
              <span>Work Experience</span>
            </h3>
            <div className="space-y-2.5">
              {candidate.workHistory.map((work, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">{work.role}</h4>
                    <span className="text-[10px] font-bold text-[#0A2540] dark:text-sky-300">
                      {work.duration}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{work.company}</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 pt-1">{work.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
              <span>Education</span>
            </h3>
            {candidate.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
              >
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">{edu.degree}</h4>
                <p className="text-xs text-[#0A2540] dark:text-sky-300 font-medium">{edu.institution}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {edu.field} • Class of {edu.graduationYear}
                </p>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {candidate.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Application Cover letter if available */}
          {application && (
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Submitted Cover Letter for {application.jobTitle}
              </h3>
              <p className="text-xs text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl whitespace-pre-line leading-relaxed">
                {application.coverLetter}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
    </ModalPortal>
  );
}
