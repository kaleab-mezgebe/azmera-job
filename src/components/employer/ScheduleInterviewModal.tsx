"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { isTodayOrFutureDate, isValidEthiopianPhone, normalizeMeetingUrl } from "@/lib/validation";
import { Candidate, Application } from "@/types";
import ModalPortal from "@/components/common/ModalPortal";
import {
  X,
  CalendarCheck,
  Video,
  MapPin,
  Clock,
  User,
  Sparkles,
} from "lucide-react";

interface ScheduleInterviewModalProps {
  candidate: Candidate;
  application?: Application;
  onClose: () => void;
}

export default function ScheduleInterviewModal({
  candidate,
  application,
  onClose,
}: ScheduleInterviewModalProps) {
  const { jobs, company, currentUser, scheduleInterview, showToast, lang } = useApp();

  const activeCompanyId = currentUser?.companyId || company.id;
  const companyJobs = jobs.filter((j) => j.companyId === activeCompanyId);
  const fallbackJob = companyJobs[0] || jobs[0];
  const [selectedJobId, setSelectedJobId] = useState(application?.jobId || fallbackJob?.id || "job-1");

  const createLiveRoomUrl = () => {
    const slug = (candidate.name || "candidate").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 18);
    const code = Math.random().toString(36).slice(2, 7);
    return `https://meet.jit.si/AzmeraJobs-${slug}-${code}`;
  };

  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [time, setTime] = useState("2:00 PM - 3:00 PM (EAT)");
  const [type, setType] = useState<"Google Meet" | "In-person" | "Phone">("Google Meet");
  const [locationOrLink, setLocationOrLink] = useState(() => createLiveRoomUrl());
  const [interviewerName, setInterviewerName] = useState(
    currentUser?.name ? `${currentUser.name} (${currentUser.title || "Recruiter"})` : "Hiring Manager"
  );
  const [notes, setNotes] = useState(
    "Discussion regarding technical architecture, experience with high-load platforms, and team culture."
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleTypeChange = (newType: "Google Meet" | "In-person" | "Phone") => {
    setType(newType);
    if (newType === "Google Meet") {
      setLocationOrLink(createLiveRoomUrl());
    } else if (newType === "In-person") {
      setLocationOrLink(`${company.location || "Bole Medhanialem Tower"}, Addis Ababa`);
    } else {
      setLocationOrLink(company.phone || "+251 91 144 8822");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isTodayOrFutureDate(date)) {
      showToast("Interview date must be today or in the future.", "error");
      return;
    }
    if (!time.trim() || !interviewerName.trim()) {
      showToast("Please fill in the time slot and interviewer name.", "error");
      return;
    }
    const normalizedMeetingLink =
      type === "Google Meet" ? normalizeMeetingUrl(locationOrLink, true) : locationOrLink.trim();
    if (type === "Google Meet" && !normalizedMeetingLink) {
      showToast("Please enter a valid Google Meet link (e.g. https://meet.google.com/abc-defg-hij).", "error");
      return;
    }
    if (type === "Phone" && !isValidEthiopianPhone(locationOrLink)) {
      showToast("Please enter a valid Ethiopian/contact phone number.", "error");
      return;
    }
    if (type === "In-person" && locationOrLink.trim().length < 5) {
      showToast("Please enter the office address for the in-person interview.", "error");
      return;
    }
    const chosenJob = jobs.find((j) => j.id === selectedJobId) || fallbackJob;
    scheduleInterview({
      applicationId: application?.id || `app-${Date.now()}`,
      jobId: application?.jobId || chosenJob?.id || selectedJobId,
      jobTitle: application?.jobTitle || chosenJob?.title || "Open Position",
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateAvatar: candidate.avatar,
      date,
      time,
      type,
      locationOrLink: normalizedMeetingLink,
      interviewerName,
      notes,
      status: "Scheduled",
    });
    showToast(`Interview scheduled with ${candidate.name}!`);
    onClose();
  };

  return (
    <ModalPortal>
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-interview-modal-title"
    >
      <div className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white dark:bg-[#131D2D] z-10">
          <div>
            <span className="text-[10px] font-bold text-[#0A2540] dark:text-[#FBBF24] bg-[#0A2540]/10 dark:bg-[#F59E0B]/20 border border-[#0A2540]/15 dark:border-[#F59E0B]/30 px-2 py-0.5 rounded-md">
              Recruitment Coordination
            </span>
            <h2 id="schedule-interview-modal-title" className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
              Schedule Interview with {candidate.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{candidate.title}</p>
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

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!application && companyJobs.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                Position / Vacancy *
              </label>
              <select
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none"
              >
                {companyJobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title} ({j.location})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Format selection */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
              Interview Format *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(["Google Meet", "In-person", "Phone"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => handleTypeChange(fmt)}
                  className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    type === fmt
                      ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] border-[#0A2540] dark:border-[#F59E0B] shadow-xs"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                Interview Date *
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                Time Slot (EAT) *
              </label>
              <input
                type="text"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="2:00 PM - 3:00 PM"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label className="block text-xs font-bold text-slate-900 dark:text-white">
                {type === "Google Meet"
                  ? "Google Meet / Live Video Link"
                  : type === "In-person"
                  ? "Venue / Office Address"
                  : "Phone Number"}
              </label>
              {type === "Google Meet" && (
                <div className="flex items-center gap-2">
                  <a
                    href="https://meet.google.com/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    Create Google Meet ↗
                  </a>
                  <span className="text-slate-300 dark:text-slate-600">•</span>
                  <button
                    type="button"
                    onClick={() => setLocationOrLink(createLiveRoomUrl())}
                    className="text-[11px] font-bold text-[#0A2540] dark:text-[#F59E0B] hover:underline cursor-pointer"
                  >
                    Auto Jitsi Room
                  </button>
                </div>
              )}
            </div>
            <input
              type="text"
              required
              value={locationOrLink}
              onChange={(e) => setLocationOrLink(e.target.value)}
              placeholder={type === "Google Meet" ? "https://meet.google.com/abc-defg-hij" : undefined}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
              Interviewer Name / Title
            </label>
            <input
              type="text"
              required
              value={interviewerName}
              onChange={(e) => setInterviewerName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
              Instructions & Preparation Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none leading-relaxed"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {t(lang, "cancel")}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold shadow-md shadow-[#0A2540]/20 cursor-pointer"
            >
              {t(lang, "schedule")}
            </button>
          </div>
        </form>
      </div>
    </div>
    </ModalPortal>
  );
}
