"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { Interview } from "@/types";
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
  const { lang } = useApp();
  const [copied, setCopied] = useState(false);
  const [showEmbeddedCall, setShowEmbeddedCall] = useState(false);

  const link = interview?.locationOrLink?.trim() || "";
  const isUrl = /^https?:\/\//i.test(link);
  const isJitsi = /^https?:\/\/(meet\.jit\.si|8x8\.vc)\//i.test(link);

  const embedUrl = isJitsi
    ? `${link}${link.includes("#") ? "&" : "#"}config.prejoinPageEnabled=true&config.startWithAudioMuted=false`
    : link;

  const handleCopy = () => {
    if (!link) return;
    void navigator.clipboard?.writeText(link).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-[#101E33] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto overflow-x-hidden">
        {/* Sticky Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-3 sticky top-0 bg-white dark:bg-[#101E33] z-10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540]">
                <Video className="w-3 h-3" />
                {interview?.type || "Interview Room"}
              </span>
              {interview?.status && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                  {interview.status}
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1.5 break-words">
              {interview?.jobTitle || fallbackTitle || "Scheduled Interview"}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {interview?.candidateName || fallbackSubtitle || "Azmera Jobs Interview Portal"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close interview room"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {interview ? (
            <>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    <span>{t(lang, "scheduleLabel")}</span>
                  </span>
                  <strong className="text-slate-900 dark:text-white">
                    {interview.date} • {interview.time}
                  </strong>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    <span>{t(lang, "interviewerLabel")}</span>
                  </span>
                  <strong className="text-slate-900 dark:text-white">
                    {interview.interviewerName}
                  </strong>
                </div>

                {interview.notes && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">{t(lang, "notesLabel")}</strong> {interview.notes}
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
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-0 text-xs font-mono font-bold text-[#0A2540] dark:text-[#F59E0B] underline break-all"
                      >
                        {link}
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

                  {/* Embedded Jitsi Video Frame if toggled */}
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

                  {/* Primary Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    {isJitsi && (
                      <button
                        type="button"
                        onClick={() => setShowEmbeddedCall((v) => !v)}
                        className="flex-1 py-3 px-4 rounded-2xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-black shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Video className="w-4 h-4" />
                        <span>
                          {showEmbeddedCall ? t(lang, "hideInAppVideo") : t(lang, "joinVideoCallHere")}
                        </span>
                      </button>
                    )}

                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 py-3 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 transition-colors ${
                        isJitsi
                          ? "border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white"
                          : "bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] shadow-md"
                      }`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{t(lang, "openMeetingNewTab")}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-amber-50/60 dark:bg-amber-950/20 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                    {interview.type === "Phone" ? (
                      <Phone className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                    ) : (
                      <MapPin className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                    )}
                    <span>{interview.type === "Phone" ? t(lang, "phoneNumberLabel") : t(lang, "interviewVenueLabel")}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 break-words">
                    {link}
                  </p>
                  {link && (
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
  );
}
