"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/context/AppContext";
import { apiFetchRaw } from "@/lib/api";
import { t } from "@/lib/i18n";
import { isCandidatePremiumActive } from "@/lib/matching";
import ModalPortal from "@/components/common/ModalPortal";
import { Candidate, TalentPool, Job } from "@/types";
import {
  Search,
  Filter,
  Users,
  MapPin,
  Briefcase,
  GraduationCap,
  Sparkles,
  Send,
  FolderPlus,
  Check,
  Star,
  Eye,
  MessageSquare,
  ShieldCheck,
  Plus,
  Bookmark,
  Share2,
  FileText,
  ChevronDown,
  X,
} from "lucide-react";
import CandidateProfileModal from "./CandidateProfileModal";

export default function TalentSourcingView() {
  const {
    candidates,
    selectedCandidate: contextSelectedCandidate,
    selectCandidate,
    jobs,
    company,
    setTab,
    openConversationWith,
    showToast,
    lang,
  } = useApp();

  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedExp, setSelectedExp] = useState("All");
  const [activePoolId, setActivePoolId] = useState<string>("all");
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [handledContextCandId, setHandledContextCandId] = useState<string | null>(null);

  if (contextSelectedCandidate && contextSelectedCandidate.id !== handledContextCandId) {
    setHandledContextCandId(contextSelectedCandidate.id);
    setSelectedCandidate(contextSelectedCandidate);
  } else if (!contextSelectedCandidate && handledContextCandId) {
    setHandledContextCandId(null);
  }

  // Invite modal state
  const [inviteCandidate, setInviteCandidate] = useState<Candidate | null>(null);
  const [selectedJobToInvite, setSelectedJobToInvite] = useState<string>("");
  const [inviteMessage, setInviteMessage] = useState("");

  // Create pool modal state
  const [createPoolOpen, setCreatePoolOpen] = useState(false);
  const [newPoolName, setNewPoolName] = useState("");

  const [talentPools, setTalentPools] = useState<TalentPool[]>([]);
  const [openPoolCandidateId, setOpenPoolCandidateId] = useState<string | null>(null);

  useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-pool-dropdown]")) {
        setOpenPoolCandidateId(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPoolCandidateId(null);
        setInviteCandidate(null);
        setCreatePoolOpen(false);
      }
    };
    document.addEventListener("mousedown", handleDocClick);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleDocClick);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    void (async () => {
      try {
        const res = await apiFetchRaw("/api/talent-pools");
        const data = (await res.json()) as { ok?: boolean; pools?: TalentPool[] };
        if (res.ok && data?.ok && Array.isArray(data.pools)) {
          setTalentPools(data.pools);
        }
      } catch {
        // ignore fetch failures
      }
    })();
  }, []);

  const companyJobs = jobs.filter((j) => j.companyId === company.id && j.status === "Active");

  // Filtering & Premium priority sorting
  const filteredCandidates = candidates
    .filter((cand) => {
      const matchesSearch =
        !search ||
        cand.name.toLowerCase().includes(search.toLowerCase()) ||
        cand.title.toLowerCase().includes(search.toLowerCase()) ||
        cand.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));

      const matchesLocation =
        selectedLocation === "All" ||
        cand.location.toLowerCase().includes(selectedLocation.toLowerCase());

      const matchesExp =
        selectedExp === "All" ||
        (selectedExp === "Junior" && cand.experienceYears <= 2) ||
        (selectedExp === "Mid" && cand.experienceYears > 2 && cand.experienceYears <= 5) ||
        (selectedExp === "Senior" && cand.experienceYears > 5);

      const matchesPool =
        activePoolId === "all" ||
        talentPools.find((p) => p.id === activePoolId)?.candidateIds.includes(cand.id);

      return matchesSearch && matchesLocation && matchesExp && matchesPool;
    })
    .sort((a, b) => Number(isCandidatePremiumActive(b)) - Number(isCandidatePremiumActive(a)));

  const handleCreatePool = async () => {
    if (!newPoolName.trim()) return;
    const poolName = newPoolName.trim();
    try {
      const res = await apiFetchRaw("/api/talent-pools", {
        method: "POST",
        body: JSON.stringify({ name: poolName, candidateIds: [] }),
      });
      const data = (await res.json()) as { ok?: boolean; pool?: TalentPool; error?: string };
      if (!res.ok || !data?.ok || !data.pool) {
        showToast(data?.error || "Could not create talent pool.", "error");
        return;
      }
      setTalentPools((prev) => [data.pool!, ...prev]);
      setNewPoolName("");
      setCreatePoolOpen(false);
      showToast(`Created Talent Pool "${data.pool.name}"!`);
    } catch {
      showToast("Network error creating talent pool.", "error");
    }
  };

  const handleToggleCandidateInPool = async (poolId: string, candidateId: string) => {
    const targetPool = talentPools.find((p) => p.id === poolId);
    if (!targetPool) return;
    const exists = targetPool.candidateIds.includes(candidateId);
    const nextIds = exists
      ? targetPool.candidateIds.filter((id) => id !== candidateId)
      : [...targetPool.candidateIds, candidateId];

    setTalentPools((prev) =>
      prev.map((p) => (p.id === poolId ? { ...p, candidateIds: nextIds } : p))
    );
    showToast("Updated candidate in Talent Pool!", "success");

    try {
      await apiFetchRaw(`/api/talent-pools/${encodeURIComponent(poolId)}`, {
        method: "PATCH",
        body: JSON.stringify({ candidateIds: nextIds }),
      });
    } catch {
      // optimistic UI already updated
    }
  };

  const handleSendInvitation = async () => {
    if (!inviteCandidate || !selectedJobToInvite) {
      showToast("Please choose a job opportunity to invite for.", "error");
      return;
    }
    const targetJob = jobs.find((j) => j.id === selectedJobToInvite);
    const jobTitle = targetJob?.title || "role";
    try {
      const res = await apiFetchRaw("/api/notifications/invite", {
        method: "POST",
        body: JSON.stringify({
          candidateId: inviteCandidate.id,
          candidateName: inviteCandidate.name,
          jobTitle,
          message: inviteMessage,
        }),
      });
      if (!res.ok) {
        showToast("Could not persist invite — please check your employer session.", "error");
        return;
      }
      showToast(`Invitation sent to ${inviteCandidate.name} for "${jobTitle}"!`, "success");
    } catch {
      showToast("Network error sending invitation.", "error");
      return;
    }
    setInviteCandidate(null);
    setSelectedJobToInvite("");
    setInviteMessage("");
  };

  return (
    <div className="space-y-6 pb-20">
      {/* ── HEADER BANNER ── */}
      <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              {t(lang, "preScreenedPool")}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t(lang, "talentSourcingTitle")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Search verified candidate profiles, organise talent pools for future vacancies,
            and proactively invite qualified Ethiopian talent to apply before posting.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCreatePoolOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold shadow-md flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap"
          >
            <FolderPlus className="w-4 h-4" />
            <span>+ {t(lang, "createTalentPoolBtn")}</span>
          </button>
        </div>
      </div>

      {/* ── TALENT POOLS QUICK BAR ── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActivePoolId("all")}
          className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activePoolId === "all"
              ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
              : "bg-white dark:bg-[#131D2D] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300"
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>All Candidates ({candidates.length})</span>
        </button>

        {talentPools.map((pool) => (
          <button
            key={pool.id}
            onClick={() => setActivePoolId(pool.id)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activePoolId === pool.id
                ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                : "bg-white dark:bg-[#131D2D] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300"
            }`}
          >
            <span>{pool.name}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-200/60 dark:bg-slate-700 font-black">
              {pool.candidateIds.length}
            </span>
          </button>
        ))}
      </div>

      {/* ── SEARCH & FILTER CONTROLS ── */}
      <div className="bg-white dark:bg-[#131D2D] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="w-full md:w-96 flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700">
          <Search className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
          <input
            type="text"
            placeholder={t(lang, "searchCandidatesPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {/* Location filter */}
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <option value="All">{t(lang, "allLocations")}</option>
            <option value="Addis Ababa">Addis Ababa</option>
            <option value="Mekelle">Mekelle</option>
            <option value="Hawassa">Hawassa</option>
            <option value="Dire Dawa">Dire Dawa</option>
          </select>

          {/* Experience level */}
          <select
            value={selectedExp}
            onChange={(e) => setSelectedExp(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <option value="All">{t(lang, "allExperienceFilter")}</option>
            <option value="Junior">{t(lang, "juniorExpFilter")}</option>
            <option value="Mid">{t(lang, "midExpFilter")}</option>
            <option value="Senior">{t(lang, "seniorExpFilter")}</option>
          </select>
        </div>
      </div>

      {/* ── CANDIDATE CARDS GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCandidates.length === 0 ? (
          <div className="col-span-full bg-white dark:bg-[#131D2D] p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
            <Users className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              No matching talent found
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Try adjusting your search keywords or clearing location filters.
            </p>
          </div>
        ) : (
          filteredCandidates.map((cand) => (
            <div
              key={cand.id}
              className="bg-white dark:bg-[#131D2D] p-5 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-[#F59E0B]/50 hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Header: Avatar, Name, Title */}
                <div className="flex items-start gap-3.5">
                  <div className="relative shrink-0">
                    <img
                      src={cand.avatar}
                      alt={cand.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-[#0A2540] dark:border-[#F59E0B]"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] shadow-xs" title="Verified Ethiopian Candidate">
                      <Check className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="overflow-hidden">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setSelectedCandidate(cand)}
                        className="text-left font-extrabold text-sm text-slate-900 dark:text-white hover:text-[#B45309] dark:hover:text-[#F59E0B] transition-colors cursor-pointer truncate"
                      >
                        {cand.name}
                      </button>
                      {isCandidatePremiumActive(cand) && (
                        <span className="px-1.5 py-0.5 rounded bg-[#F59E0B] text-[#0A2540] text-[9px] font-black uppercase tracking-wider shrink-0">
                          Priority
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#0A2540] dark:text-sky-300 truncate">
                      {cand.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#F59E0B]" />
                      <span>{cand.location} • {cand.experienceYears} yrs exp</span>
                    </p>
                  </div>
                </div>

                {/* Candidate bio / objective */}
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 line-clamp-2 leading-relaxed">
                  {cand.bio}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {cand.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                  {cand.skills.length > 4 && (
                    <span className="px-1.5 py-0.5 rounded-lg text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
                      +{cand.skills.length - 4}
                    </span>
                  )}
                </div>

                {/* Profile completeness & CV badge */}
                <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>{cand.cvFileName?.trim() || "No CV uploaded"}</span>
                  </span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {cand.profileCompletion}% Complete
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setInviteCandidate(cand);
                      if (companyJobs.length > 0) {
                        setSelectedJobToInvite(companyJobs[0].id);
                      }
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Invite</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openConversationWith({
                        seekerId: cand.id,
                        participantName: cand.name,
                        participantAvatar: cand.avatar,
                        jobTitle: cand.title,
                      })
                    }
                    className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                    <span>Message</span>
                  </button>
                </div>

                {/* Pool quick save & view full profile */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => setSelectedCandidate(cand)}
                    className="text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View CV Profile</span>
                  </button>

                  {/* Add to Pool dropdown */}
                  <div className="relative" data-pool-dropdown>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenPoolCandidateId((prev) => (prev === cand.id ? null : cand.id))
                      }
                      aria-expanded={openPoolCandidateId === cand.id}
                      className="text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer py-1 px-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                      <span>Pool</span>
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    {openPoolCandidateId === cand.id && (() => {
                      const renderPoolBody = (mobileSheet: boolean) => (
                        <>
                          <div className="px-3 py-1 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            <span>Add to Talent Pool:</span>
                            {mobileSheet && (
                              <button
                                type="button"
                                onClick={() => setOpenPoolCandidateId(null)}
                                className="px-2 py-0.5 rounded text-[11px] font-bold text-slate-500 cursor-pointer"
                              >
                                Close
                              </button>
                            )}
                          </div>
                          {talentPools.map((p) => {
                            const inPool = p.candidateIds.includes(cand.id);
                            return (
                              <button
                                key={p.id}
                                onClick={() => handleToggleCandidateInPool(p.id, cand.id)}
                                className={`w-full text-left px-3 ${mobileSheet ? "py-2" : "py-1.5"} text-xs font-semibold flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer`}
                              >
                                <span className="truncate">{p.name}</span>
                                {inPool && <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                              </button>
                            );
                          })}
                        </>
                      );

                      return (
                        <>
                          <div className="hidden sm:block sm:absolute sm:right-0 sm:bottom-full sm:mb-1 sm:w-52 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] py-2 z-[70]">
                            {renderPoolBody(false)}
                          </div>
                          {typeof document !== "undefined" &&
                            createPortal(
                              <div className="sm:hidden fixed inset-0 z-[80] flex items-end justify-center p-4 pb-24 bg-black/40">
                                <div
                                  className="fixed inset-0"
                                  onClick={() => setOpenPoolCandidateId(null)}
                                  aria-hidden="true"
                                />
                                <div className="relative w-full max-w-sm rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] py-2">
                                  {renderPoolBody(true)}
                                </div>
                              </div>,
                              document.body
                            )}
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── INVITE TO APPLY MODAL ── */}
      {inviteCandidate && (
        <ModalPortal>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-candidate-modal-title"
          onClick={() => setInviteCandidate(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-black">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="invite-candidate-modal-title" className="font-extrabold text-base text-slate-900 dark:text-white">
                    Invite Candidate to Apply
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Direct invitation from {company.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInviteCandidate(null)}
                aria-label={t(lang, "closeModal")}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Candidate summary */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <img
                src={inviteCandidate.avatar}
                alt={inviteCandidate.name}
                className="w-11 h-11 rounded-xl object-cover border border-emerald-500"
              />
              <div>
                <p className="font-bold text-xs text-slate-900 dark:text-white">
                  {inviteCandidate.name}
                </p>
                <p className="text-[11px] text-[#0A2540] dark:text-[#F59E0B] font-semibold">
                  {inviteCandidate.title}
                </p>
                <p className="text-[10px] text-slate-400">
                  {inviteCandidate.location} • {inviteCandidate.experienceYears} yrs experience
                </p>
              </div>
            </div>

            {/* Select Vacancy */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Select Open Vacancy to Invite For:
              </label>
              {companyJobs.length === 0 ? (
                <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl text-xs text-amber-800 dark:text-amber-300">
                  No active jobs found. Please publish a vacancy first.
                </div>
              ) : (
                <select
                  value={selectedJobToInvite}
                  onChange={(e) => setSelectedJobToInvite(e.target.value)}
                  className="w-full p-2.5 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                >
                  {companyJobs.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.title} ({j.location})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Optional Personal Note */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Personalized Invitation Message:
              </label>
              <textarea
                rows={3}
                placeholder="Hello! We reviewed your profile and believe your experience would be a tremendous fit for our team..."
                value={inviteMessage}
                onChange={(e) => setInviteMessage(e.target.value)}
                className="w-full p-3 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 outline-none focus:border-[#F59E0B]"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setInviteCandidate(null)}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSendInvitation}
                className="px-5 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-black shadow-md cursor-pointer"
              >
                Dispatch Invitation →
              </button>
            </div>
          </div>
        </div>
        </ModalPortal>
      )}

      {/* ── CREATE TALENT POOL MODAL ── */}
      {createPoolOpen && (
        <ModalPortal>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-pool-modal-title"
          onClick={() => setCreatePoolOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 id="create-pool-modal-title" className="font-extrabold text-base text-slate-900 dark:text-white">
                Create New Talent Pool
              </h3>
              <button
                type="button"
                onClick={() => setCreatePoolOpen(false)}
                aria-label={t(lang, "closeModal")}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Pool Name (e.g. Bilingual Waitstaff, Senior React Developers):
              </label>
              <input
                type="text"
                placeholder="Enter talent pool title..."
                value={newPoolName}
                onChange={(e) => setNewPoolName(e.target.value)}
                className="w-full p-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setCreatePoolOpen(false)}
                className="px-3 py-1.5 text-xs font-bold text-slate-500"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePool}
                className="px-4 py-2 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] text-xs font-black cursor-pointer shadow-xs"
              >
                Create Pool
              </button>
            </div>
          </div>
        </div>
        </ModalPortal>
      )}

      {/* ── CANDIDATE PROFILE MODAL ── */}
      {selectedCandidate && (
        <CandidateProfileModal
          candidate={selectedCandidate}
          onClose={() => {
            setSelectedCandidate(null);
            selectCandidate(null);
          }}
        />
      )}
    </div>
  );
}
