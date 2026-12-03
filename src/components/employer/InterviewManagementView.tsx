"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { t, tStatus } from "@/lib/i18n";
import { normalizeMeetingUrl } from "@/lib/validation";
import { Interview } from "@/types";
import {
  CalendarCheck,
  Video,
  MapPin,
  Clock,
  User,
  PlusCircle,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import ScheduleInterviewModal from "./ScheduleInterviewModal";
import InterviewRoomModal from "@/components/common/InterviewRoomModal";

export default function InterviewManagementView() {
  const { interviews, candidates, respondToInterview, showToast, lang } = useApp();
  const [filter, setFilter] = useState<"All" | "Scheduled" | "Completed">("All");
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [scheduleCandidateId, setScheduleCandidateId] = useState<string | null>(null);
  const [activeMeeting, setActiveMeeting] = useState<Interview | null>(null);

  const filtered = interviews.filter((i) => {
    if (filter === "All") return true;
    return i.status === filter;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white dark:bg-[#101E33] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            {t(lang, "interviewManagementTitle")}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track scheduled video conferences, phone calls, and in-person interviews in
            Addis Ababa.
          </p>
        </div>

        <button
          onClick={() => setIsScheduleOpen(true)}
          className="px-5 py-2.5 rounded-2xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold shadow-md shadow-[#0A2540]/20 flex items-center gap-2 transition-all cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t(lang, "schedule")}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["All", "Scheduled", "Completed"] as const).map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              filter === st
                ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] font-bold shadow-xs"
                : "bg-white dark:bg-[#101E33] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {st === "All" ? tStatus(lang, "All") : st} (
            {interviews.filter((i) => st === "All" || i.status === st).length})
          </button>
        ))}
      </div>

      {/* Interviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-2 bg-white dark:bg-[#101E33] p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
            <CalendarCheck className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {t(lang, "noInterviewsView")}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t(lang, "scheduleFromCardsHint")}
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#101E33] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 hover:border-[#F59E0B]/50 transition-colors"
            >
              {/* Header: Candidate & Status */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={item.candidateAvatar}
                    alt={item.candidateName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#0A2540] dark:border-[#F59E0B]"
                  />
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {item.candidateName}
                    </h3>
                    <p className="text-xs text-[#0A2540] dark:text-[#38BDF8] font-medium">{item.jobTitle}</p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    item.status === "Scheduled"
                      ? "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                      : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              {/* Date, Time & Mode */}
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    <span>{t(lang, "scheduleLabel")}</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {item.date} • {item.time}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    {item.type === "Google Meet" ? (
                      <Video className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    ) : (
                      <MapPin className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    )}
                    <span>Format:</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white truncate max-w-[200px]">
                    {item.type} ({item.locationOrLink})
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">{t(lang, "interviewerLabel")}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {item.interviewerName}
                  </span>
                </div>
              </div>

              {/* Notes */}
              {item.notes && (
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white">{t(lang, "notesLabel")}</strong> {item.notes}
                </p>
              )}

              {/* Actions */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                {(() => {
                  const directUrl = normalizeMeetingUrl(
                    item.locationOrLink,
                    item.type === "Google Meet"
                  );
                  if (item.type === "Google Meet" || directUrl) {
                    return (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveMeeting(item)}
                          className="px-4 py-2 bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>{t(lang, "joinInterviewRoom")}</span>
                        </button>
                        {directUrl && (
                          <a
                            href={directUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] inline-flex items-center gap-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>
                              {/meet\.google\.com/i.test(directUrl) ? "Google Meet" : "Open Link"}
                            </span>
                          </a>
                        )}
                      </div>
                    );
                  }
                  return (
                    <button
                      type="button"
                      onClick={() => setActiveMeeting(item)}
                      className="text-xs font-semibold text-[#0A2540] dark:text-[#F59E0B] hover:underline text-left cursor-pointer"
                    >
                      {item.locationOrLink || "In-Person / Office"}
                    </button>
                  );
                })()}

                <button
                  onClick={() => {
                    if (item.status === "Scheduled" || item.status === "Confirmed") {
                      respondToInterview(item.id, "Completed");
                    } else {
                      setScheduleCandidateId(item.candidateId);
                      setIsScheduleOpen(true);
                    }
                  }}
                  className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {item.status === "Scheduled" || item.status === "Confirmed" ? t(lang, "markCompletedLabel") : t(lang, "requestReschedule")}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {isScheduleOpen && (
        <ScheduleInterviewModal
          candidate={candidates.find((c) => c.id === scheduleCandidateId) || candidates[0]}
          onClose={() => {
            setIsScheduleOpen(false);
            setScheduleCandidateId(null);
          }}
        />
      )}

      {activeMeeting && (
        <InterviewRoomModal
          interview={activeMeeting}
          onClose={() => setActiveMeeting(null)}
        />
      )}
    </div>
  );
}
