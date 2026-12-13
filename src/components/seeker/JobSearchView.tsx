"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { t, tCategory, tExperienceLevel, tJobType, tWorkplaceType } from "@/lib/i18n";
import { ETHIOPIAN_LOCATIONS, MOCK_CATEGORIES } from "@/data/mockData";
import { formatSalaryRange } from "@/lib/validation";
import { computeJobMatch, isCandidatePremiumActive } from "@/lib/matching";
import {
  Search,
  MapPin,
  Briefcase,
  Filter,
  X,
  Bookmark,
  ShieldCheck,
  ChevronDown,
  Clock,
  Sparkles,
  SlidersHorizontal,
  Bell,
  Check,
  Globe2,
} from "lucide-react";

export default function JobSearchView() {
  const {
    role,
    seeker,
    jobs,
    selectJob,
    toggleSaveJob,
    isJobSaved,
    searchQuery,
    setSearchQuery,
    selectedLocation,
    setSelectedLocation,
    selectedCategory,
    setSelectedCategory,
    fastTrackOnly,
    setFastTrackOnly,
    jobAlertPrefs,
    setJobAlertPrefs,
    openPaymentModal,
    showToast,
    lang,
  } = useApp();

  const [selectedJobType, setSelectedJobType] = useState<string>("All Types");
  const [selectedExperience, setSelectedExperience] = useState<string>("All Experience");
  const [minSalary, setMinSalary] = useState<number>(0);
  const [globalRemoteOnly, setGlobalRemoteOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<"match" | "latest" | "salary-high">("latest");
  const isPremium = isCandidatePremiumActive(seeker);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [alertMenuOpen, setAlertMenuOpen] = useState(false);

  // Filtered jobs (exclude unpublished Drafts)
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (job.status === "Draft") return false;
      // Query filter
      const matchesQuery =
        !searchQuery ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Location filter
      const matchesLocation =
        selectedLocation === "All Locations (Ethiopia)" ||
        !selectedLocation ||
        job.location.toLowerCase().includes(selectedLocation.toLowerCase().split("(")[0].trim());

      // Category filter
      const matchesCategory =
        selectedCategory === "All Categories" ||
        !selectedCategory ||
        job.category === selectedCategory;

      // Job type filter
      const matchesType =
        selectedJobType === "All Types" ||
        job.type === selectedJobType ||
        job.workplaceType === selectedJobType;

      // Experience filter
      const matchesExp =
        selectedExperience === "All Experience" ||
        job.experienceLevel.includes(selectedExperience.split(" ")[0]);

      // Salary filter
      const matchesSalary = job.salaryMax >= minSalary;

      // Fast-track filter
      const matchesFastTrack = !fastTrackOnly || Boolean(job.directAgentApply);

      // Worldwide / Remote opportunity filter
      const matchesGlobal =
        !globalRemoteOnly ||
        job.workplaceType === "Remote" ||
        /remote|worldwide|global|international|hybrid/i.test(`${job.location} ${job.type}`);

      return (
        matchesQuery &&
        matchesLocation &&
        matchesCategory &&
        matchesType &&
        matchesExp &&
        matchesSalary &&
        matchesFastTrack &&
        matchesGlobal
      );
    });
  }, [
    jobs,
    searchQuery,
    selectedLocation,
    selectedCategory,
    selectedJobType,
    selectedExperience,
    minSalary,
    fastTrackOnly,
    globalRemoteOnly,
  ]);

  const sortedJobs = useMemo(() => {
    return [...filteredJobs].sort((a, b) => {
      if (sortBy === "match" || isPremium) {
        const diff = computeJobMatch(seeker, b).score - computeJobMatch(seeker, a).score;
        if (sortBy === "match" && diff !== 0) return diff;
      }
      if (sortBy === "salary-high") {
        return b.salaryMax - a.salaryMax;
      }
      // Pin featured and VIP vacancies at the top of search results
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [filteredJobs, sortBy, isPremium, seeker]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedLocation("All Locations (Ethiopia)");
    setSelectedCategory("All Categories");
    setSelectedJobType("All Types");
    setSelectedExperience("All Experience");
    setMinSalary(0);
    setFastTrackOnly(false);
    setGlobalRemoteOnly(false);
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedLocation !== "All Locations (Ethiopia)" ||
    selectedCategory !== "All Categories" ||
    selectedJobType !== "All Types" ||
    selectedExperience !== "All Experience" ||
    minSalary > 0 ||
    fastTrackOnly ||
    globalRemoteOnly;

  return (
    <div className="space-y-6 pb-20">
      {/* Top Search & Filter Bar */}
      <div className="p-4 sm:p-5 rounded-3xl border shadow-xs space-y-3" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="flex flex-col md:flex-row gap-2.5">
          <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D]">
            <Search className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
            <input
              type="text"
              placeholder={t(lang, "searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs sm:text-sm text-slate-900 dark:text-white bg-transparent outline-none placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="md:w-64 flex items-center gap-2 px-3 py-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B]">
            <MapPin className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none cursor-pointer"
            >
              <option value="All Locations (Ethiopia)" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">
                {t(lang, "allLocations")}
              </option>
              {ETHIOPIAN_LOCATIONS.filter((l) => !l.includes("All Locations")).map(
                (loc) => (
                  <option key={loc} value={loc} className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">
                    {loc}
                  </option>
                )
              )}
            </select>
          </div>

          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
            <span>{t(lang, "filterJobs")}</span>
          </button>
        </div>

        {/* Quick Category and Type Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider shrink-0">
            {t(lang, "sector")}
          </span>
          <button
            onClick={() => setSelectedCategory("All Categories")}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === "All Categories"
                ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {t(lang, "allSectors")}
          </button>
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat.name
                  ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tCategory(lang, cat.name)}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={fastTrackOnly}
            onClick={() => setFastTrackOnly(!fastTrackOnly)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              fastTrackOnly
                ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {t(lang, "fastTrackTab")}
          </button>
        </div>
      </div>

      {/* Main Grid: Sidebar Filters on Desktop + Job Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Desktop Filter Sidebar */}
        <div
          className={`lg:block ${
            showMobileFilters ? "block" : "hidden"
          } lg:col-span-1 space-y-5 p-5 rounded-3xl border shadow-xs h-fit`}
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t(lang, "filterJobs")}</h3>
            </div>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#0A2540] dark:text-[#F59E0B] hover:underline font-semibold cursor-pointer"
              >
                {t(lang, "resetAll")}
              </button>
            )}
          </div>

          {/* Job Type */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">
              {t(lang, "employmentType")}
            </label>
            <div className="space-y-1.5">
              {["All Types", "Full-time", "Contract", "Hybrid", "Remote"].map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                >
                  <input
                    type="radio"
                    name="jobType"
                    checked={selectedJobType === type}
                    onChange={() => setSelectedJobType(type)}
                    className="accent-[#0A2540] dark:accent-[#F59E0B]"
                  />
                  <span>{type === "All Types" ? t(lang, "allTypes") : tJobType(lang, type)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Experience Level */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">
              {t(lang, "experienceLevel")}
            </label>
            <div className="space-y-1.5">
              {["All Experience", "Entry Level", "Mid Level", "Senior Level"].map((exp) => (
                <label
                  key={exp}
                  className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                >
                  <input
                    type="radio"
                    name="expLevel"
                    checked={selectedExperience === exp}
                    onChange={() => setSelectedExperience(exp)}
                    className="accent-[#0A2540] dark:accent-[#F59E0B]"
                  />
                  <span>{exp === "All Experience" ? t(lang, "allExperience") : tExperienceLevel(lang, exp)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Salary Minimum in ETB */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-900 dark:text-white">
                {t(lang, "minSalary")}
              </label>
              <span className="text-xs font-bold text-[#0A2540] dark:text-[#F59E0B]">
                {minSalary > 0 ? `${minSalary.toLocaleString()} ETB` : "Any"}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={80000}
              step={5000}
              value={minSalary}
              onChange={(e) => setMinSalary(Number(e.target.value))}
              className="w-full accent-[#0A2540] dark:accent-[#F59E0B] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1">
              <span>0 ETB</span>
              <span>40k ETB</span>
              <span>80k+ ETB</span>
            </div>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-3 space-y-4">
          {/* Results Summary Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-2xl border relative" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
            <span className="text-xs font-semibold text-slate-900 dark:text-white">
              <strong className="font-extrabold text-[#0A2540] dark:text-[#F59E0B]">{sortedJobs.length}</strong>{" "}
              {t(lang, "showingJobs")}
            </span>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setGlobalRemoteOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  globalRemoteOnly
                    ? "bg-[#0A2540] dark:bg-[#F59E0B] border-[#0A2540] dark:border-[#F59E0B] text-white dark:text-[#0A2540]"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>{t(lang, "worldwideRemote")}</span>
              </button>

              <button
                type="button"
                onClick={() => setAlertMenuOpen(!alertMenuOpen)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  jobAlertPrefs.enabled
                    ? "bg-amber-50 dark:bg-amber-950/50 border-[#F59E0B]/50 text-[#0A2540] dark:text-[#F59E0B]"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <Bell className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{t(lang, "jobAlerts")}</span>
                {jobAlertPrefs.enabled && <Check className="w-3 h-3 text-emerald-600" />}
              </button>

              <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">{t(lang, "sortBy")}:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "match" | "latest" | "salary-high")}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1 text-xs font-semibold text-slate-900 dark:text-white outline-none cursor-pointer"
              >
                <option value="latest" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">{t(lang, "newestFirst")}</option>
                <option value="match" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">{t(lang, "bestMatchSort")}</option>
                <option value="salary-high" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">{t(lang, "highestSalary")}</option>
              </select>
            </div>

            {alertMenuOpen && (
              <div className="w-full mt-2 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-bold text-slate-900 dark:text-white">{t(lang, "alertChannels")}</span>
                  {(["platform", "telegram", "email", "sms"] as const).map((ch) => (
                    <label key={ch} className="flex items-center gap-1.5 cursor-pointer capitalize text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={jobAlertPrefs.channels[ch]}
                        onChange={(e) => {
                          if (ch === "sms" && e.target.checked && role === "seeker" && !isPremium) {
                            showToast("SMS instant match alerts require Azmera Premium Seeker (499 ETB/30d).", "info");
                            openPaymentModal({
                              sku: "seeker_premium",
                              amount: 499,
                              purpose: "seeker_premium",
                              purposeLabel: "Azmera Premium Seeker (30 Days)",
                              title: "Enable Instant SMS Job Match Alerts",
                              description: "Subscribe to Premium (499 ETB / 30 days) for SMS job matching, priority employer ranking, and unlimited CV edits.",
                              metadata: { candidateId: seeker.id, candidateName: seeker.name },
                            });
                            return;
                          }
                          setJobAlertPrefs((prev) => ({
                            ...prev,
                            enabled: true,
                            channels: { ...prev.channels, [ch]: e.target.checked },
                          }));
                        }}
                        className="accent-[#0A2540] dark:accent-[#F59E0B]"
                      />
                      <span>{ch === "sms" ? (isPremium ? "SMS (Premium)" : "SMS (Pro)") : ch}</span>
                    </label>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setJobAlertPrefs((prev) => ({ ...prev, enabled: true, keyword: searchQuery || selectedCategory }));
                    setAlertMenuOpen(false);
                    showToast(`Job alert saved for "${searchQuery || selectedCategory}"!`, "success");
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] font-bold cursor-pointer"
                >
                  {t(lang, "save")}
                </button>
              </div>
            )}
          </div>

          {/* Empty State */}
          {sortedJobs.length === 0 ? (
            <div className="p-12 rounded-3xl border text-center space-y-3" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-2xl flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {t(lang, "noJobsFound")}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {t(lang, "tryAdjustingFilters")}
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-4 py-2 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl shadow-xs cursor-pointer"
              >
                {t(lang, "clearFilters")}
              </button>
            </div>
          ) : (
            /* Job Cards List */
            <div className="space-y-3.5">
              {sortedJobs.map((job) => {
                const saved = isJobSaved(job.id);
                const match = role === "seeker" ? computeJobMatch(seeker, job) : null;
                return (
                  <div
                    key={job.id}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] hover:border-slate-300 dark:hover:border-slate-600 transition-colors group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      {/* Left: Company Logo & Details */}
                      <div className="flex items-start gap-3.5">
                        <img
                          src={job.companyLogo}
                          alt={job.companyName}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0 bg-white"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                              {job.companyName}
                            </span>
                            {job.verified && (
                              <ShieldCheck className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                            )}
                            {match && match.score >= 30 && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800 px-2 py-0.5 rounded-md">
                                <Sparkles className="w-3 h-3" />
                                <span>{match.score}% Match</span>
                              </span>
                            )}
                            {job.featured && (
                              <span className="inline-flex items-center text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50 px-2 py-0.5 rounded-md">
                                {t(lang, "featuredGoldBadge")}
                              </span>
                            )}
                            {job.directAgentApply && !job.featured && (
                              <span className="inline-flex items-center text-[10px] font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 px-2 py-0.5 rounded-md">
                                {t(lang, "directApplyBadge")}
                              </span>
                            )}
                            <span className="text-[11px] text-slate-400">
                              · {job.postedDate}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => selectJob(job.id)}
                            className="text-left font-bold text-base text-slate-900 dark:text-white transition-colors cursor-pointer hover:text-[#0A2540] dark:hover:text-[#F59E0B]"
                          >
                            {job.title}
                          </button>

                          <div className="flex flex-wrap items-center gap-2 text-xs pt-0.5 text-slate-500 dark:text-slate-400">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              {job.location}
                            </span>
                            <span>·</span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">
                              {tJobType(lang, job.type)}
                            </span>
                            <span>·</span>
                            <span>{tWorkplaceType(lang, job.workplaceType)}</span>
                            {job.openingsCount && (
                              <>
                                <span>·</span>
                                <span>{job.openingsCount} {t(lang, "vacanciesWord")}</span>
                              </>
                            )}
                          </div>

                          {/* Skills Pills */}
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {job.skills.slice(0, 4).map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                              >
                                {skill}
                              </span>
                            ))}
                            {job.skills.length > 4 && (
                              <span className="px-1.5 py-0.5 text-[10px] text-slate-400">
                                +{job.skills.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right: Salary & Actions */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                        <div className="text-left sm:text-right">
                          <span className="text-[10px] block font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            Salary (Monthly)
                          </span>
                          <span className="text-sm font-black text-slate-900 dark:text-[#FBBF24]">
                            {formatSalaryRange(job.salaryMin, job.salaryMax, job.salaryCurrency || "ETB")}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleSaveJob(job.id)}
                            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                              saved
                                ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-[#D97706]"
                                : "border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                            }`}
                            title={saved ? "Job saved" : "Bookmark job"}
                            aria-label={saved ? "Remove saved job" : "Bookmark job"}
                          >
                            <Bookmark
                              className={`w-4 h-4 ${saved ? "fill-[#F59E0B] text-[#F59E0B]" : ""}`}
                            />
                          </button>

                          <button
                            onClick={() => selectJob(job.id)}
                            className="px-4 py-2 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold transition-all shadow-xs hover:shadow-md cursor-pointer hover:scale-[1.02]"
                          >
                            {t(lang, "viewJob")}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
