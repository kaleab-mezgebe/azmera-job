"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { normalizeMeetingUrl } from "@/lib/validation";
import { Interview } from "@/types";
import ModalPortal from "@/components/common/ModalPortal";
import {
  X,
  Video,
  Copy,
  Check,
  ExternalLink,
  Clock,
  User,
  MapPin,
  Phone,
  CalendarCheck,
  Save,
} from "lucide-react";

interface InterviewRoomModalProps {
  interview?: Interview | null;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  onClose: () => void;
}

export default function InterviewRoomModal({
  interview,
  fallbackTitle,
  fallbackSubtitle,
  onClose,
}: InterviewRoomModalProps) {
  const { lang, role, interviews, updateInterview, showToast } = useApp();
  const activeInterview =
    (interview ? interviews.find((item) => item.id === interview.id) : null) || interview;

  const rawLink = activeInterview?.locationOrLink?.trim() || "";
  const normalizedLink = normalizeMeetingUrl(rawLink, activeInterview?.type === "Google Meet");
  const isUrl = Boolean(normalizedLink);
  const isJitsi = /^https?:\/\/(meet\.jit\.si|8x8\.vc)\//i.test(normalizedLink);
  const isGoogleMeet = /^https?:\/\/meet\.google\.com\//i.test(normalizedLink);
  const canEditMeetLink = Boolean(activeInterview && (role === "employer" || role === "admin"));

  const [copied, setCopied] = useState(false);
  const [showEmbeddedCall, setShowEmbeddedCall] = useState(false);
  const [draftLink, setDraftLink] = useState(normalizedLink || rawLink);
  const [isSavingLink, setIsSavingLink] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const embedUrl = isJitsi
    ? `${normalizedLink}${normalizedLink.includes("#") ? "&" : "#"}config.prejoinPageEnabled=true&config.startWithAudioMuted=false`
    : normalizedLink;

  const handleCopy = () => {
    const toCopy = normalizedLink || rawLink;
    if (!toCopy) return;
    void navigator.clipboard?.writeText(toCopy).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveMeetLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInterview) return;
    const valid = normalizeMeetingUrl(draftLink, true);
    if (!valid) {
      showToast("Enter a valid Google Meet link (e.g. https://meet.google.com/abc-defg-hij) or video URL.", "error");
      return;
    }
    setIsSavingLink(true);
    try {
      const ok = await updateInterview(activeInterview.id, { locationOrLink: valid });
      if (ok) setDraftLink(valid);
    } finally {
      setIsSavingLink(false);
    }
  };

  return (
    <ModalPortal>
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interview-room-modal-title"
    >
      <div className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto overflow-x-hidden">
        {/* Sticky Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-3 sticky top-0 bg-white dark:bg-[#131D2D] z-10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540]">
                <Video className="w-3 h-3" />
                {activeInterview?.type || "Interview Room"}
              </span>
              {activeInterview?.status && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                  {activeInterview.status}
                </span>
              )}
            </div>
            <h2 id="interview-room-modal-title" className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1.5 break-words">
              {activeInterview?.jobTitle || fallbackTitle || "Scheduled Interview"}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activeInterview?.candidateName || fallbackSubtitle || "Azmera Jobs Interview Portal"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={t(lang, "closeModal")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {activeInterview ? (
            <>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    <span>{t(lang, "scheduleLabel")}</span>
                  </span>
                  <strong className="text-slate-900 dark:text-white">
                    {activeInterview.date} • {activeInterview.time}
                  </strong>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    <span>{t(lang, "interviewerLabel")}</span>
                  </span>
                  <strong className="text-slate-900 dark:text-white">
                    {activeInterview.interviewerName}
                  </strong>
                </div>

                {activeInterview.notes && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">{t(lang, "notesLabel")}</strong> {activeInterview.notes}
                  </div>
                )}
              </div>

              {isUrl ? (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                      {t(lang, "meetingRoomLink")}
                    </span>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <a
                        href={normalizedLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-0 text-xs font-mono font-bold text-[#0A2540] dark:text-[#F59E0B] underline break-all"
                      >
                        {normalizedLink}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="shrink-0 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span>{t(lang, "copiedLabel")}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t(lang, "copyLinkLabel")}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Embedded Jitsi Video Frame if manually toggled */}
                  {isJitsi && showEmbeddedCall && (
                    <div className="rounded-2xl overflow-hidden border-2 border-[#0A2540] dark:border-[#F59E0B] bg-black aspect-video w-full">
                      <iframe
                        src={embedUrl}
                        title="Azmera Live Video Interview Room"
                        allow="camera; microphone; fullscreen; display-capture; autoplay"
                        className="w-full h-full border-0"
                      />
                    </div>
                  )}

                  {/* Primary Action Buttons: Direct External Launch always first */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={normalizedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 px-4 rounded-2xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-black shadow-md flex items-center justify-center gap-2 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{isGoogleMeet ? "Open Google Meet" : t(lang, "openMeetingNewTab")}</span>
                    </a>

                    {isJitsi && (
                      <button
                        type="button"
                        onClick={() => setShowEmbeddedCall((v) => !v)}
                        className="flex-1 py-3 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-black flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Video className="w-4 h-4" />
                        <span>
                          {showEmbeddedCall ? t(lang, "hideInAppVideo") : t(lang, "joinVideoCallHere")}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-amber-50/60 dark:bg-amber-950/20 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                    {activeInterview.type === "Phone" ? (
                      <Phone className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                    ) : (
                      <MapPin className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                    )}
                    <span>{activeInterview.type === "Phone" ? t(lang, "phoneNumberLabel") : t(lang, "interviewVenueLabel")}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 break-words">
                    {rawLink}
                  </p>
                  {rawLink && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="px-3 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? t(lang, "copiedLabel") : t(lang, "copyDetailsLabel")}</span>
                    </button>
                  )}
                </div>
              )}

              {canEditMeetLink && activeInterview.type === "Google Meet" && (
                <form
                  onSubmit={handleSaveMeetLink}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/40 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                        Google Meet Host Controls
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Start a live Google Meet, copy its link, and save it here so the candidate joins the exact room.
                      </p>
                    </div>
                    <a
                      href="https://meet.google.com/new"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-xs"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Start Instant Google Meet</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={draftLink}
                      onChange={(e) => setDraftLink(e.target.value)}
                      placeholder="https://meet.google.com/abc-defg-hij"
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSavingLink}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold disabled:opacity-60 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{isSavingLink ? "Saving..." : "Save Meet Link"}</span>
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="p-6 text-center space-y-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <CalendarCheck className="w-8 h-8 text-[#F59E0B] mx-auto" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {t(lang, "interviewPendingTitle")}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                {t(lang, "interviewPendingDesc")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
    </ModalPortal>
  );
}
