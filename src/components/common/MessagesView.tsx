"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useApp } from "@/context/AppContext";
import { apiFetchRaw, resolveApiAssetUrl } from "@/lib/api";
import { downloadDocumentOrSummary } from "@/lib/invoice";
import { t } from "@/lib/i18n";
import { Conversation, MessageItem } from "@/types";
import ScheduleInterviewModal from "@/components/employer/ScheduleInterviewModal";
import {
  MessageSquare,
  Search,
  Send,
  CalendarCheck,
  Building2,
  User,
  ShieldCheck,
  CheckCheck,
  Check,
  Paperclip,
  Phone,
  Video,
  Sparkles,
  MoreVertical,
  ArrowLeft,
} from "lucide-react";

export default function MessagesView() {
  const {
    role,
    currentUser,
    seeker,
    company,
    candidates,
    showToast,
    setTab,
    pendingConversation,
    clearPendingConversation,
    lang,
  } = useApp();

  // Initial mock conversations
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "conv-1",
      participantId: "skylight-recruiter",
      participantName: "Yohannes Tekle (Skylight Hotel)",
      participantAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=160&auto=format&fit=crop&q=80",
      participantRole: "employer",
      jobTitle: "Senior Full Stack Software Engineer",
      lastMessage: "Could you be available for an online screening interview this Thursday at 10:00 AM EAT?",
      lastMessageTime: "10:32 AM",
      unreadCount: 1,
      messages: [
        {
          id: "m-1",
          senderId: "skylight-recruiter",
          senderName: "Yohannes Tekle",
          senderRole: "employer",
          content: "Hello Dawit! We reviewed your application for the Senior Full Stack role at Ethiopian Skylight Hotel. Your React and TypeScript experience stands out.",
          timestamp: "10:20 AM",
          read: true,
        },
        {
          id: "m-2",
          senderId: "cand-1",
          senderName: "Dawit Bekele",
          senderRole: "seeker",
          content: "Thank you Yohannes! I'm very excited about the hospitality modernization initiatives at Skylight. Looking forward to discussing further.",
          timestamp: "10:25 AM",
          read: true,
        },
        {
          id: "m-3",
          senderId: "skylight-recruiter",
          senderName: "Yohannes Tekle",
          senderRole: "employer",
          content: "Could you be available for an online screening interview this Thursday at 10:00 AM EAT?",
          timestamp: "10:32 AM",
          read: false,
        },
      ],
    },
    {
      id: "conv-2",
      participantId: "tdrf-lead",
      participantName: "Dr. Almaz Gebre (TDRF)",
      participantAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80",
      participantRole: "employer",
      jobTitle: "Humanitarian Logistics & Operations",
      lastMessage: "Your emergency response portfolio has been verified by the board.",
      lastMessageTime: "Yesterday",
      unreadCount: 0,
      messages: [
        {
          id: "m-201",
          senderId: "tdrf-lead",
          senderName: "Dr. Almaz Gebre",
          senderRole: "employer",
          content: "Selam Dawit, thank you for submitting your verification details for our Mekelle station.",
          timestamp: "Yesterday",
          read: true,
        },
        {
          id: "m-202",
          senderId: "cand-1",
          senderName: "Dawit Bekele",
          senderRole: "seeker",
          content: "Selam Dr. Almaz, all requested certificates and references have been uploaded to Azmera.",
          timestamp: "Yesterday",
          read: true,
        },
        {
          id: "m-203",
          senderId: "tdrf-lead",
          senderName: "Dr. Almaz Gebre",
          senderRole: "employer",
          content: "Your emergency response portfolio has been verified by the board.",
          timestamp: "Yesterday",
          read: true,
        },
      ],
    },
    {
      id: "conv-3",
      participantId: "chapa-hr",
      participantName: "Bethlehem Assefa (Chapa Financial)",
      participantAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
      participantRole: "employer",
      jobTitle: "Payment Gateway Engineer",
      lastMessage: "We would like to discuss our Telebirr & CBE settlement engine architecture.",
      lastMessageTime: "Nov 21",
      unreadCount: 0,
      messages: [
        {
          id: "m-301",
          senderId: "chapa-hr",
          senderName: "Bethlehem Assefa",
          senderRole: "employer",
          content: "Hello! We are expanding our merchant integration team.",
          timestamp: "Nov 21",
          read: true,
        },
        {
          id: "m-302",
          senderId: "chapa-hr",
          senderName: "Bethlehem Assefa",
          senderRole: "employer",
          content: "We would like to discuss our Telebirr & CBE settlement engine architecture.",
          timestamp: "Nov 21",
          read: true,
        },
      ],
    },
  ]);

  const [activeConvId, setActiveConvId] = useState<string>("conv-1");
  const [handledPendingId, setHandledPendingId] = useState<string | null>(null);
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [inputMessage, setInputMessage] = useState("");
  const [uploadingAttachment, setUploadingAttachment] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const attachmentInputRef = useRef<HTMLInputElement | null>(null);

  if (pendingConversation && pendingConversation.id !== handledPendingId) {
    setHandledPendingId(pendingConversation.id);
    const existing = conversations.find(
      (c) =>
        c.id === pendingConversation.id ||
        (pendingConversation.participantId && c.participantId === pendingConversation.participantId)
    );
    if (existing) {
      setActiveConvId(existing.id);
    } else {
      setConversations((prev) => [pendingConversation, ...prev]);
      setActiveConvId(pendingConversation.id);
    }
    setMobileShowThread(true);
  }

  useEffect(() => {
    if (pendingConversation && pendingConversation.id === handledPendingId) {
      clearPendingConversation();
    }
  }, [pendingConversation, handledPendingId, clearPendingConversation]);

  const activeConv = conversations.find((c) => c.id === activeConvId) || conversations[0];

  useEffect(() => {
    let active = true;
    const syncMessages = async () => {
      try {
        const res = await apiFetchRaw("/api/messages");
        if (active && res.ok) {
          const data = (await res.json()) as { conversations?: Conversation[] };
          if (Array.isArray(data.conversations) && data.conversations.length > 0) {
            const serverConvs = data.conversations;
            setConversations((prev) => {
              const serverIds = new Set(serverConvs.map((c) => c.id));
              const localOnly = prev.filter((c) => !serverIds.has(c.id));
              return [...localOnly, ...serverConvs];
            });
          }
        }
      } catch {
        // fallback cleanly to existing state
      }
    };
    void syncMessages();
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void syncMessages();
      }
    }, 12000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void syncMessages();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      active = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const filteredConversations = conversations.filter(
    (c) =>
      c.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.jobTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sendMessageContent = (content: string) => {
    if (!content.trim() || !activeConv) return;

    const newMsg: MessageItem = {
      id: `m-${Date.now()}`,
      senderId: currentUser?.id || (role === "employer" ? "user-emp-skylight" : role === "admin" ? "user-admin" : "cand-1"),
      senderName: currentUser?.name || (role === "employer" ? company.name : role === "admin" ? "Azmera Admin" : seeker.name),
      senderRole: role === "employer" ? "employer" : role === "admin" ? "admin" : "seeker",
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: true,
    };

    const updatedConvs = conversations.map((c) => {
      if (c.id === activeConv.id) {
        return {
          ...c,
          lastMessage: newMsg.content,
          lastMessageTime: "Just now",
          messages: [...c.messages, newMsg],
        };
      }
      return c;
    });

    setConversations(updatedConvs);
    void apiFetchRaw("/api/messages", {
      method: "POST",
      body: JSON.stringify({ conversationId: activeConv.id, message: newMsg }),
    }).catch(() => {});
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    sendMessageContent(inputMessage);
    setInputMessage("");
  };

  const handleAttachmentSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast("Attachment must be 5 MB or smaller.", "error");
      return;
    }
    setUploadingAttachment(true);
    try {
      const dataBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
        reader.onerror = () => reject(new Error("Read failed"));
        reader.readAsDataURL(file);
      });
      const res = await apiFetchRaw("/api/uploads", {
        method: "POST",
        body: JSON.stringify({
          filename: file.name,
          mimeType: file.type || "application/pdf",
          dataBase64,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        file?: { originalName: string; url: string; sizeLabel: string };
      } | null;
      if (!res.ok || !data?.ok || !data.file) {
        showToast(data?.error || "Attachment upload failed.", "error");
        return;
      }
      sendMessageContent(
        `Attachment: ${data.file.originalName} (${data.file.sizeLabel}) — ${resolveApiAssetUrl(data.file.url)}`
      );
      showToast(`Sent attachment "${data.file.originalName}"!`, "success");
    } catch {
      showToast("Error uploading attachment.", "error");
    } finally {
      setUploadingAttachment(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* ── HEADER ── */}
      <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-[#0A2540] dark:bg-amber-950 dark:text-[#F59E0B]">
              {t(lang, "directConversations")}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t(lang, "messagesTitle")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Connect directly between hiring managers, verified recruiters, and candidates with instant messaging.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {role === "employer" ? (
            <button
              onClick={() => setTab("interviews")}
              className="px-4 py-2 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>View Scheduled Interviews</span>
            </button>
          ) : (
            <button
              onClick={() => setTab("applications")}
              className="px-4 py-2 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span>My Applications Status</span>
            </button>
          )}
        </div>
      </div>

      {/* ── MESSAGING TWO-COLUMN CONTAINER ── */}
      <div className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[520px] md:min-h-[580px]">
        {/* Left column: Conversations list */}
        <div className={`${mobileShowThread ? "hidden md:flex" : "flex"} md:col-span-5 lg:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex-col`}>
          {/* Search bar */}
          <div className="p-3.5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={t(lang, "searchConversationsPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* List of threads */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
            {filteredConversations.map((conv) => {
              const isActive = activeConv?.id === conv.id;
              return (
                <button
                  key={conv.id}
                  onClick={() => {
                    setActiveConvId(conv.id);
                    setMobileShowThread(true);
                    // Mark as read in local state + PostgreSQL
                    setConversations((prev) =>
                      prev.map((c) => (c.id === conv.id ? { ...c, unreadCount: 0 } : c))
                    );
                    void apiFetchRaw("/api/messages", {
                      method: "PATCH",
                      body: JSON.stringify({ conversationId: conv.id }),
                    }).catch(() => {});
                  }}
                  className={`w-full p-4 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-slate-100 dark:bg-slate-800/90 border-l-4 border-[#0A2540] dark:border-[#F59E0B]"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={conv.participantAvatar}
                      alt={conv.participantName}
                      className="w-11 h-11 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                    />
                    {conv.participantRole === "employer" && (
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#F59E0B] text-[#0A2540] flex items-center justify-center shadow-xs">
                        <Building2 className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {conv.participantName}
                      </h4>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">
                        {conv.lastMessageTime}
                      </span>
                    </div>

                    {conv.jobTitle && (
                      <p className="text-[11px] font-semibold text-[#0A2540] dark:text-sky-300 truncate mt-0.5">
                        {conv.jobTitle}
                      </p>
                    )}

                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-1">
                      {conv.lastMessage}
                    </p>
                  </div>

                  {conv.unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-[#F59E0B] text-[#0A2540] shrink-0">
                      {conv.unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Active conversation thread */}
        <div className={`${mobileShowThread ? "flex" : "hidden md:flex"} md:col-span-7 lg:col-span-8 flex-col h-full bg-slate-50/50 dark:bg-[#0B111B]`}>
          {!activeConv ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2">
              <MessageSquare className="w-8 h-8 text-slate-400" />
              <p className="text-sm font-bold text-slate-900 dark:text-white">No active conversation</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Select a conversation thread or start one from a candidate or job card.</p>
            </div>
          ) : (
          <>
          {/* Thread Header */}
          <div className="scroll-mt-20 p-3.5 sm:p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileShowThread(false)}
                className="md:hidden p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                aria-label="Back to conversations"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <img
                src={activeConv.participantAvatar}
                alt={activeConv.participantName}
                className="w-10 h-10 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                    {activeConv.participantName}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 shrink-0">
                    <Check className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {activeConv.jobTitle || "Direct Recruitment Thread"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const roomSlug = activeConv.id.replace(/[^a-zA-Z0-9-]/g, "");
                  const roomUrl = `https://meet.jit.si/AzmeraCall-${roomSlug}-${Date.now().toString(36).slice(-4)}`;
                  sendMessageContent(`Video Call Room started — Join live: ${roomUrl}`);
                  window.open(roomUrl, "_blank", "noopener,noreferrer");
                  showToast("Video call room opened and link shared in chat!", "success");
                }}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                title="Start Live Browser Video Call"
              >
                <Video className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Video Call</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (role === "employer") {
                    setIsScheduleOpen(true);
                  } else {
                    setTab("applications");
                  }
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-[#B45309] dark:text-[#F59E0B] hover:bg-amber-100 text-xs font-bold border border-amber-200 dark:border-amber-900 flex items-center gap-1.5 cursor-pointer"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{role === "employer" ? t(lang, "schedule") : t(lang, "interviews")}</span>
              </button>
            </div>
          </div>

          {/* Messages list */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            <div className="text-center my-2">
              <span className="px-3 py-1 rounded-full bg-slate-200/60 dark:bg-slate-800 text-[10px] font-bold text-slate-500">
                Encrypted &amp; Logged under Azmera Platform Governance
              </span>
            </div>

            {activeConv.messages.map((m) => {
              const isMe =
                (role === "employer" && m.senderRole === "employer") ||
                (role === "seeker" && m.senderRole === "seeker") ||
                (role === "admin" && m.senderRole === "admin");

              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-1 px-1">
                    <span className="font-bold">{m.senderName}</span>
                    <span>• {m.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed shadow-2xs space-y-2 ${
                      isMe
                        ? "bg-[#0A2540] text-white rounded-tr-none dark:bg-[#F59E0B] dark:text-[#0A2540] font-medium"
                        : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <p>{m.content}</p>
                    {(() => {
                      const uploadMatch = m.content.match(/\/api\/uploads\/[A-Za-z0-9._-]+/);
                      const videoMatch = m.content.match(/https:\/\/meet\.jit\.si\/[A-Za-z0-9._-]+/);
                      return (
                        <>
                          {uploadMatch && (
                            <button
                              type="button"
                              onClick={() => {
                                const fileName = uploadMatch[0].split("/").pop() || "attachment";
                                downloadDocumentOrSummary(fileName, m.content, uploadMatch[0]);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/10 dark:bg-white/15 hover:underline font-bold text-[11px] cursor-pointer"
                            >
                              <Paperclip className="w-3 h-3" />
                              <span>Download Attachment</span>
                            </button>
                          )}
                          {videoMatch && (
                            <a
                              href={videoMatch[0]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-[11px]"
                            >
                              <Video className="w-3 h-3" />
                              <span>{t(lang, "joinVideoCallHere")}</span>
                            </a>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  {isMe && (
                    <div className="flex items-center gap-1 mt-0.5 px-1 text-[10px] text-slate-400">
                      <span>Delivered</span>
                      <CheckCheck className="w-3 h-3 text-[#F59E0B] dark:text-[#0A2540]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Message Input Bar */}
          <div className="p-3.5 bg-white dark:bg-[#131D2D] border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <input
              ref={attachmentInputRef}
              type="file"
              accept=".pdf,image/png,image/jpeg,image/webp,.docx"
              className="hidden"
              onChange={handleAttachmentSelect}
            />
            <button
              type="button"
              disabled={uploadingAttachment}
              onClick={() => attachmentInputRef.current?.click()}
              aria-label="Attach Document"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50"
              title="Attach Document (PDF, Image, DOCX)"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <input
              type="text"
              placeholder={t(lang, "typeMessage")}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              className="flex-1 px-4 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 outline-none focus:border-[#F59E0B]"
            />

            <button
              type="button"
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              aria-label={t(lang, "sendBtn")}
              className="p-2.5 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] disabled:opacity-40 shadow-xs cursor-pointer transition-all"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          </>
          )}
        </div>
      </div>

      {isScheduleOpen && role === "employer" && (
        <ScheduleInterviewModal
          candidate={candidates.find((c) => c.id === activeConv?.participantId) || candidates[0]}
          onClose={() => setIsScheduleOpen(false)}
        />
      )}
    </div>
  );
}
