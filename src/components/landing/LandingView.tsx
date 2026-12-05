"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { t, tCategory, tWorkplaceType, tJobType } from "@/lib/i18n";
import { MOCK_CATEGORIES, ETHIOPIAN_LOCATIONS } from "@/data/mockData";
import { BASE_PATH, AZMERA_TELEGRAM_HANDLE, AZMERA_TELEGRAM_URL } from "@/lib/constants";
import { formatSalaryRange } from "@/lib/validation";
import { stripRichFormatting } from "@/components/common/RichDocumentRenderer";
import {
  Search,
  MapPin,
  Briefcase,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Users,
  Award,
  Bookmark,
  ChevronRight,
  Code,
  Landmark,
  Palette,
  Truck,
  Radio,
  BarChart3,
  Globe2,
  Send,
  Phone,
  Flame,
  FileText,
  Star,
  Check,
  Zap,
  ArrowUpRight,
  Clock,
  Layers,
  FileCheck,
  Calendar,
  CreditCard,
  X,
} from "lucide-react";

export default function LandingView() {
  const {
    role,
    jobs,
    companies,
    candidates,
    setTab,
    selectJob,
    selectCandidate,
    toggleSaveJob,
    isJobSaved,
    searchQuery,
    setSearchQuery,
    selectedLocation,
    setSelectedLocation,
    selectedCategory,
    setSelectedCategory,
    setFastTrackOnly,
    showToast,
    openPaymentModal,
    lang,
  } = useApp();

  const goEmployerTab = (targetTab: string, customMsg?: string) => {
    if (role === "employer") {
      setTab(targetTab);
    } else {
      showToast(customMsg || "Please sign in with an Employer account to continue.", "info");
      setTab("signin");
    }
  };

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [localLocation, setLocalLocation] = useState(
    selectedLocation === "All Locations (Ethiopia)" ? "" : selectedLocation
  );
  const [localCategory, setLocalCategory] = useState(
    selectedCategory || "All Categories"
  );
  const [activeJobTab, setActiveJobTab] = useState<
    "all" | "direct" | "hospitality" | "ngo" | "tech" | "banking"
  >("all");
  const [activeAudienceTab, setActiveAudienceTab] = useState<"seeker" | "employer">(
    "seeker"
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFastTrackOnly(false);
    setSearchQuery(localSearch);
    if (localLocation) setSelectedLocation(localLocation);
    if (localCategory && localCategory !== "All Categories") {
      setSelectedCategory(localCategory);
    }
    setTab("search");
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Code":
        return Code;
      case "Landmark":
        return Landmark;
      case "Palette":
        return Palette;
      case "TrendingUp":
        return TrendingUp;
      case "Truck":
        return Truck;
      case "Radio":
        return Radio;
      case "BarChart3":
        return BarChart3;
      default:
        return Briefcase;
    }
  };

  // Filter jobs for featured grid & pin featured vacancies at the top
  const filteredFeaturedJobs = jobs
    .filter((job) => {
      if (activeJobTab === "direct") return job.directAgentApply;
      if (activeJobTab === "hospitality")
        return (
          job.category.toLowerCase().includes("hospitality") ||
          job.title.toLowerCase().includes("skylight") ||
          job.title.toLowerCase().includes("hotel")
        );
      if (activeJobTab === "ngo")
        return (
          job.category.toLowerCase().includes("management") ||
          job.companyId === "tdrf" ||
          job.companyId === "unicef" ||
          job.title.toLowerCase().includes("director")
        );
      if (activeJobTab === "tech")
        return (
          job.category.toLowerCase().includes("software") ||
          job.category.toLowerCase().includes("design") ||
          job.skills.some((s) => ["Next.js", "Python", "TypeScript", "DevOps"].includes(s))
        );
      if (activeJobTab === "banking")
        return (
          job.category.toLowerCase().includes("banking") ||
          job.category.toLowerCase().includes("finance") ||
          job.companyId === "dashen" ||
          job.companyId === "chapa"
        );
      return true;
    })
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <div className="flex flex-col min-h-screen theme-bg theme-text">
      {/* ── 1. HERO SECTION ── */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B111B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
            <span>{t(lang, "heroBadge")}</span>
          </div>

          {/* Centered Editorial Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#0A2540] dark:text-white tracking-tight leading-[1.12] max-w-4xl mx-auto">
            {t(lang, "heroTitlePart1")}
            <br />
            <span className="text-[#D97706] dark:text-[#F59E0B] inline-block mt-1 sm:mt-2">
              {t(lang, "heroTitlePart2")}
            </span>
          </h1>

          {/* Centered Subtitle */}
          <p className="text-sm sm:text-base max-w-2xl mx-auto mt-5 text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {t(lang, "heroSubtitle")}
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-9 p-2 rounded-2xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-center gap-2 max-w-4xl mx-auto transition-colors focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B]"
          >
            {/* Field 1: Keyword search */}
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-2">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                id="hero-search-keyword"
                name="keyword"
                type="text"
                aria-label={t(lang, "heroSearchPlaceholder")}
                placeholder={t(lang, "heroSearchPlaceholder")}
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 outline-none font-medium"
              />
              {localSearch && (
                <button
                  type="button"
                  onClick={() => setLocalSearch("")}
                  aria-label="Clear search"
                  className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Divider 1 */}
            <div className="hidden md:block w-px h-8 bg-slate-200 dark:bg-slate-700 shrink-0" />

            {/* Field 2: Location dropdown */}
            <div className="w-full md:w-52 flex items-center gap-2.5 px-4 py-2 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
              <MapPin className="w-5 h-5 text-[#F59E0B] shrink-0" />
              <select
                id="hero-search-location"
                name="location"
                aria-label={t(lang, "heroLocationPlaceholder")}
                value={localLocation}
                onChange={(e) => setLocalLocation(e.target.value)}
                className="w-full bg-transparent text-sm sm:text-base text-slate-800 dark:text-slate-200 outline-none cursor-pointer font-medium"
              >
                <option value="" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">
                  {t(lang, "heroLocationPlaceholder")}
                </option>
                {ETHIOPIAN_LOCATIONS.filter((l) => !l.includes("All Locations")).map(
                  (loc) => (
                    <option
                      key={loc}
                      value={loc}
                      className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white"
                    >
                      {loc}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Divider 2 */}
            <div className="hidden md:block w-px h-8 bg-slate-200 dark:bg-slate-700 shrink-0" />

            {/* Field 3: Category dropdown */}
            <div className="w-full md:w-56 flex items-center gap-2.5 px-4 py-2 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
              <Layers className="w-5 h-5 text-slate-400 shrink-0" />
              <select
                id="hero-search-category"
                name="category"
                aria-label={t(lang, "allCategories")}
                value={localCategory}
                onChange={(e) => setLocalCategory(e.target.value)}
                className="w-full bg-transparent text-sm sm:text-base text-slate-800 dark:text-slate-200 outline-none cursor-pointer font-medium"
              >
                <option value="All Categories" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">
                  {t(lang, "allCategories")}
                </option>
                {MOCK_CATEGORIES.map((cat) => (
                  <option
                    key={cat.id}
                    value={cat.name}
                    className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white"
                  >
                    {tCategory(lang, cat.name)}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-3 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] font-semibold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
            >
              <span>{t(lang, "searchJobs")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Popular Search Suggestions */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">{t(lang, "popular")}</span>
            {[
              "Software & Next.js",
              "Ethiopian Skylight Hotel",
              "TDRF Mekelle (NGO)",
              "Commercial Bank",
              "Bole, Addis Ababa",
              "Fast-Track Direct Apply",
            ].map((term) => (
              <button
                key={term}
                onClick={() => {
                  if (term.includes("Fast-Track")) {
                    setFastTrackOnly(true);
                    setTab("search");
                  } else {
                    setFastTrackOnly(false);
                    setSearchQuery(term);
                    setTab("search");
                  }
                }}
                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:text-[#0A2540] dark:hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Live Platform Stats Strip */}
          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 text-center">
            <div className="py-3 px-3">
              <div className="text-2xl sm:text-3xl font-bold text-[#0A2540] dark:text-white tracking-tight tabular-nums">
                {jobs.filter((j) => j.approved !== false && j.status === "Active").length}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                {t(lang, "activeJobs")}
              </div>
            </div>
            <div className="py-3 px-3">
              <div className="text-2xl sm:text-3xl font-bold text-[#0A2540] dark:text-white tracking-tight tabular-nums">
                {companies.length}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                {t(lang, "companies")}
              </div>
            </div>
            <div className="py-3 px-3">
              <div className="text-2xl sm:text-3xl font-bold text-[#0A2540] dark:text-white tracking-tight tabular-nums">
                {candidates.length}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                {t(lang, "jobSeekersCount")}
              </div>
            </div>
            <div className="py-3 px-3">
              <div className="text-2xl sm:text-3xl font-bold text-[#0A2540] dark:text-white tracking-tight tabular-nums">
                100%
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                {t(lang, "adminVerifiedLabel")}
              </div>
            </div>
          </div>

          {/* Azmera Job Matchmaking Banner */}
          <div className="mt-10 max-w-4xl mx-auto p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#131D2D] flex flex-col md:flex-row items-center justify-between gap-5 text-left">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-white shrink-0">
                <img
                  src={`${BASE_PATH}/azmera-logo.png`}
                  alt="Azmera Jobs Logo"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Azmera Job Connect
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {t(lang, "verifiedOnly")}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-md leading-relaxed">
                  {t(lang, "jobMatchDesc")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0">
              <a
                href={AZMERA_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#0A2540] dark:text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                <span>{t(lang, "applyTelegram")}</span>
              </a>
              <button
                onClick={() => goEmployerTab("post-job", "Sign in with an Employer account to post a job.")}
                className="flex-1 md:flex-initial px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>{t(lang, "postJobNavy")}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TRUSTED BY INDUSTRY LEADERS & ENTERPRISES ── */}
      <section className="py-9 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B111B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-5">
            {t(lang, "trustedBy")}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-center justify-center">
            {[
              { name: "Ethiopian Skylight", tag: "Hospitality & Hotels", Icon: Building2 },
              { name: "Dashen Bank", tag: "Commercial Banking", Icon: Landmark },
              { name: "Chapa Technologies", tag: "FinTech Switch", Icon: CreditCard },
              { name: "UNICEF Ethiopia", tag: "Humanitarian Org", Icon: Globe2 },
              { name: "TDRF Tigray", tag: "Relief Fund", Icon: Users },
              { name: "Kuraz Technologies", tag: "Design & Software", Icon: Code },
            ].map((co, i) => {
              const Icon = co.Icon;
              return (
                <button
                  type="button"
                  key={i}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] hover:border-slate-300 dark:hover:border-slate-600 transition-colors flex items-center gap-2.5 text-left group cursor-pointer"
                  onClick={() => {
                    setSearchQuery(co.name);
                    setTab("search");
                  }}
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white truncate group-hover:text-[#0A2540] dark:group-hover:text-[#F59E0B]">
                      {co.name}
                    </h4>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate block">
                      {co.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. THE AZMERA RECRUITMENT ADVANTAGE ── */}
      <section className="py-14 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            <Zap className="w-3.5 h-3.5 text-[#D97706] dark:text-[#F59E0B]" />
            <span>{t(lang, "modernRecruitmentStandard")}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t(lang, "recruitmentAdvantageTitle")}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t(lang, "recruitmentAdvantageSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Bento Card 1: Fast-Track Direct Apply (Large) */}
          <div className="md:col-span-2 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-[#D97706] dark:text-[#F59E0B] border border-amber-200/70 dark:border-amber-800/60 flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-[11px]">
                  {t(lang, "verifiedOnly")}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t(lang, "directScreeningTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {t(lang, "directScreeningDesc")}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t(lang, "zeroAgencyFee")}</span>
              </div>
              <button
                onClick={() => {
                  setFastTrackOnly(true);
                  setTab("search");
                }}
                className="px-4 py-2 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <span>{t(lang, "viewFastTrack")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bento Card 2: 100% Salary Transparency */}
          <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t(lang, "salaryTransparencyTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(lang, "salaryTransparencyDesc")}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
                {t(lang, "topCompRangeLabel")}
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {t(lang, "compRangeVal")}
              </span>
            </div>
          </div>

          {/* Bento Card 3: Structured Job Circulars & Attachments */}
          <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t(lang, "wordCircularTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(lang, "wordCircularDesc")}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <FileCheck className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
              <span>{t(lang, "downloadToR")}</span>
            </div>
          </div>

          {/* Bento Card 4: Multi-Regional Footprint (Large) */}
          <div className="md:col-span-2 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center">
                  <Globe2 className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                  Addis Ababa · Mekelle · Hawassa · Dire Dawa
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t(lang, "multiRegionalTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                {t(lang, "multiRegionalDesc")}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-center font-semibold text-slate-700 dark:text-slate-200">
                Addis Ababa (3,100+)
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-center font-semibold text-slate-700 dark:text-slate-200">
                Mekelle (140+)
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-center font-semibold text-slate-700 dark:text-slate-200">
                Hawassa (280+)
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-center font-semibold text-slate-700 dark:text-slate-200">
                Dire Dawa (210+)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. FEATURED VACANCIES WITH INTERACTIVE SECTOR TABS ── */}
      <section className="py-16 border-y border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#07111D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-extrabold text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider">
                {t(lang, "handpickedBanner")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                {t(lang, "featuredVacancies")}
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {([
                { id: "all", label: t(lang, "allHandpickedTab") },
                { id: "direct", label: t(lang, "fastTrackTab") },
                { id: "hospitality", label: t(lang, "hospitalityTab") },
                { id: "ngo", label: t(lang, "ngoTab") },
                { id: "tech", label: t(lang, "techTab") },
                { id: "banking", label: t(lang, "bankingTab") },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveJobTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${activeJobTab === tab.id
                    ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-sm"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#F59E0B]"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFeaturedJobs.slice(0, 6).map((job) => {
              const saved = isJobSaved(job.id);
              return (
                <div
                  key={job.id}
                  className="rounded-2xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-colors p-5 flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Row: Company & Bookmark */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 truncate">
                        <img
                          src={job.companyLogo}
                          alt={job.companyName}
                          className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 bg-white shrink-0"
                        />
                        <div className="truncate">
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                              {job.companyName}
                            </span>
                            {job.verified && (
                              <ShieldCheck className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                            )}
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5 truncate">
                            <MapPin className="w-3 h-3 shrink-0" />
                            {job.location}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleSaveJob(job.id)}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer shrink-0 ${saved
                          ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-[#D97706]"
                          : "border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`}
                        title={saved ? "Saved" : "Save job"}
                        aria-label={saved ? "Saved" : "Save job"}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${saved ? "fill-[#D97706] text-[#D97706]" : ""}`}
                        />
                      </button>
                    </div>

                    {/* Job Title */}
                    <button
                      type="button"
                      onClick={() => selectJob(job.id)}
                      className="text-left font-bold text-base text-slate-900 dark:text-white group-hover:text-[#0A2540] dark:group-hover:text-[#F59E0B] transition-colors cursor-pointer line-clamp-1"
                    >
                      {job.title}
                    </button>

                    {/* Description Excerpt */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {stripRichFormatting(job.description)}
                    </p>

                    {/* Clean restrained tags (max 1-2 highlights) + inline metadata */}
                    <div className="flex flex-wrap items-center gap-2 mt-3.5">
                      {job.featured && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50">
                          {t(lang, "featuredGoldBadge")}
                        </span>
                      )}
                      {job.directAgentApply && !job.featured && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {t(lang, "directApplyBadge")}
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {tJobType(lang, job.type)} · {tWorkplaceType(lang, job.workplaceType)}
                        {job.openingsCount ? ` · ${job.openingsCount} ${t(lang, "vacanciesWord")}` : ""}
                      </span>
                    </div>
                  </div>

                  {/* Bottom: Salary and Apply */}
                  <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium uppercase tracking-wider">
                        {t(lang, "salary")}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {formatSalaryRange(job.salaryMin, job.salaryMax, job.salaryCurrency || "ETB")}
                      </span>
                    </div>

                    <button
                      onClick={() => selectJob(job.id)}
                      className="px-3.5 py-2 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{t(lang, "viewDetails")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setTab("search")}
              className="px-5 py-2.5 rounded-xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-500 text-xs font-semibold text-slate-900 dark:text-white inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span>{t(lang, "exploreAllJobsBtn")} ({jobs.length})</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </section>

      {/* ── 5. TOP PRE-SCREENED ETHIOPIAN TALENT SHOWCASE (TECH RECRUITER STYLE) ── */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0A2540]/5 dark:bg-[#F59E0B]/10 text-xs font-bold text-[#0A2540] dark:text-[#FBBF24]">
              <Users className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>{t(lang, "preScreenedPool")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {t(lang, "topCandidatesHeading")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t(lang, "topCandidatesDesc")}
            </p>
          </div>

          <button
            onClick={() => goEmployerTab("talent-sourcing", "Sign in with an Employer account to browse candidates.")}
            className="text-xs sm:text-sm font-bold text-[#0A2540] dark:text-[#F59E0B] hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <span>{t(lang, "viewFullTalentPipeline")}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {candidates.slice(0, 4).map((cand) => (
            <div
              key={cand.id}
              className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-sm hover:shadow-lg hover:border-[#F59E0B] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <img
                    src={cand.avatar}
                    alt={cand.name}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-[#F59E0B] shadow-xs"
                  />
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200">
                    {t(lang, "availableNow")}
                  </span>
                </div>

                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-[#F59E0B] transition-colors">
                  {cand.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                  {cand.title}
                </p>

                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-2">
                  <MapPin className="w-3 h-3 text-[#0A2540] dark:text-[#F59E0B]" />
                  <span>{cand.location}</span>
                  <span>•</span>
                  <span>{cand.experienceYears}+ {t(lang, "yrsExpLabel")}</span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 line-clamp-2 leading-relaxed">
                  {cand.bio}
                </p>

                <div className="flex flex-wrap gap-1 mt-3">
                  {cand.skills.slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    if (role === "employer") {
                      selectCandidate(cand.id);
                    }
                    goEmployerTab("talent-sourcing", `Sign in as an Employer to view ${cand.name}'s profile.`);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] text-xs font-bold text-slate-800 dark:text-white transition-colors cursor-pointer"
                >
                  {t(lang, "requestCandidateProfile")}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 6. TWO AUDIENCES: HOW AZMERA WORKS (DUAL FLOW) ── */}
      <section id="how-it-works" className="py-16 md:py-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B111B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-extrabold text-[#B45309] dark:text-[#F59E0B] uppercase tracking-wider">
              {t(lang, "streamlinedPlatform")}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
              {t(lang, "howItWorksTitle")}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t(lang, "howItWorksSubtitle")}
            </p>

            {/* Audience Switcher Tabs */}
            <div className="pt-3 flex justify-center">
              <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl inline-flex">
                <button
                  onClick={() => setActiveAudienceTab("seeker")}
                  className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeAudienceTab === "seeker"
                    ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                    : "text-slate-600 dark:text-slate-400"
                    }`}
                >
                  {t(lang, "jobSeeker")}
                </button>
                <button
                  onClick={() => setActiveAudienceTab("employer")}
                  className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeAudienceTab === "employer"
                    ? "bg-[#F59E0B] text-[#0A2540] shadow-xs"
                    : "text-slate-600 dark:text-slate-400"
                    }`}
                >
                  {t(lang, "forEmployers")}
                </button>
              </div>
            </div>
          </div>

          {activeAudienceTab === "seeker" ? (
            /* Seeker 3 Steps */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: t(lang, "seekerStep1Title"),
                  desc: t(lang, "seekerStep1Desc"),
                  badge: t(lang, "seekerPerk1"),
                },
                {
                  step: "02",
                  title: t(lang, "seekerStep2Title"),
                  desc: t(lang, "seekerStep2Desc"),
                  badge: t(lang, "seekerPerk2"),
                },
                {
                  step: "03",
                  title: t(lang, "seekerStep3Title"),
                  desc: t(lang, "seekerStep3Desc"),
                  badge: t(lang, "seekerPerk3"),
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#131D2D] space-y-4 relative"
                >
                  <span className="text-3xl font-black text-[#0A2540] dark:text-[#F59E0B]">
                    {item.step}
                  </span>
                  <span className="block text-[11px] font-bold text-slate-500 uppercase">
                    {item.badge}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            /* Employer 3 Steps */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: t(lang, "empStep1Title"),
                  desc: t(lang, "empStep1Desc"),
                  badge: t(lang, "employerPerk1"),
                },
                {
                  step: "02",
                  title: t(lang, "empStep2Title"),
                  desc: t(lang, "empStep2Desc"),
                  badge: t(lang, "employerPerk2"),
                },
                {
                  step: "03",
                  title: t(lang, "empStep3Title"),
                  desc: t(lang, "empStep3Desc"),
                  badge: t(lang, "employerPerk3"),
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#131D2D] space-y-4 relative"
                >
                  <span className="text-3xl font-black text-[#D97706] dark:text-[#F59E0B]">
                    {item.step}
                  </span>
                  <span className="block text-[11px] font-bold text-slate-500 uppercase">
                    {item.badge}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── 7. CLIENT & CANDIDATE TESTIMONIALS ── */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-extrabold text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider">
            {t(lang, "verifiedFeedback")}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t(lang, "whatLeadersSay")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote:
                "Azmera's fast-track recruitment allowed us to interview and place hospitality specialists quickly across Addis Ababa. Outstanding agency reliability.",
              name: "Yohannes Tekle",
              title: "Talent Acquisition Director",
              company: "Ethiopian Skylight Hotel",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
            },
            {
              quote:
                "The reach of Azmera Job Connect across Mekelle and Tigray for our Executive Director search gave us immediate access to qualified, mission-driven diaspora and local leaders.",
              name: "Mulugeta Gebre",
              title: "Operations Board Member",
              company: "Tigray Disaster Relief Fund (TDRF)",
              avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
            },
            {
              quote:
                "Transparent ETB salary ranges from day one! I applied via Telegram directly to Azmera, had my screening interview the same week, and was placed at a top FinTech firm.",
              name: "Selamawit Bekele",
              title: "Software Engineer",
              company: "Placed at Chapa Technologies",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
            },
          ].map((testi, i) => (
            <div
              key={i}
              className="p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                &ldquo;{testi.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={testi.avatar}
                  alt={testi.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#F59E0B]"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {testi.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {testi.title} • {testi.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING & PAYMENT GATEWAYS (TELEBIRR, CBE, M-PESA) ── */}
      <section id="pricing" className="py-16 md:py-20 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B111B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider">
              {t(lang, "monetizationGatewaysBanner")}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
              {t(lang, "pricingTitle")}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t(lang, "pricingSubtitle")}
            </p>
          </div>

          {/* 3 Payment Methods Visual Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Telebirr Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-[#131D2D] border border-emerald-500/30 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#00843D] text-white flex items-center justify-center font-black text-sm shadow-md shadow-[#00843D]/20">
                  tb
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">telebirr</h3>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.2 rounded">Fast</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Merchant ID: <strong>884219</strong> • *127#
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                SuperApp QR
              </span>
            </div>

            {/* CBE Bank Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#0A2540] text-[#F59E0B] flex items-center justify-center font-black text-sm shadow-md">
                  CBE
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">CBE Bank &amp; CBE Birr</h3>
                    <span className="text-[10px] font-bold text-[#0A2540] dark:text-[#F59E0B] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.2 rounded">#1 Bank</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Acc: <strong>1000 4829 19283</strong>
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#0A2540] dark:text-[#F59E0B]">
                Mobile &amp; USSD
              </span>
            </div>

            {/* M-Pesa Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-[#131D2D] border border-green-500/30 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#00B04F] text-white flex items-center justify-center font-black text-sm shadow-md shadow-[#00B04F]/20">
                  MP
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">M-Pesa Safaricom</h3>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-950 px-1.5 py-0.2 rounded">1-Tap STK</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Till / Shortcode: <strong>782100</strong>
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-green-600 dark:text-green-400">
                Phone Prompt
              </span>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Standard Post */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {t(lang, "standardPlan")}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {t(lang, "standardVacancyTitle")}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">500</span>
                  <span className="text-xs font-bold text-slate-500">{t(lang, "per30Days")}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(lang, "standardPlanDesc")}
                </p>
                <ul className="space-y-2 text-xs pt-2">
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "liveOnPortal30Days")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "candidateAppDashboard")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "payViaLocalGateways")}</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() =>
                  openPaymentModal({
                    sku: "job_post_standard",
                    amount: 500,
                    purpose: "job_post_standard",
                    purposeLabel: "Standard Vacancy Post (500 ETB)",
                    title: "Standard Post Payment",
                  })
                }
                className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] text-xs font-bold text-slate-900 dark:text-white transition-colors cursor-pointer"
              >
                {t(lang, "chooseStandard")}
              </button>
            </div>

            {/* Featured Post (Most Popular) */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#131D2D] border-2 border-[#0A2540] dark:border-[#F59E0B] shadow-sm flex flex-col justify-between space-y-4 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] text-[10px] font-bold rounded-md uppercase">
                {t(lang, "mostPopular")}
              </div>
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D97706] dark:text-[#F59E0B]">
                  {t(lang, "featuredPlan")}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t(lang, "featuredVacancyTitle")}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">1,500</span>
                  <span className="text-xs font-semibold text-slate-500">{t(lang, "per30Days")}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(lang, "featuredPlanDesc")}
                </p>
                <ul className="space-y-2 text-xs pt-2">
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "featuredBadgeBullet")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "telegramChannelAlertBullet")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "talentMatch48hBullet")}</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() =>
                  openPaymentModal({
                    sku: "job_post_featured",
                    amount: 1500,
                    purpose: "job_post_featured",
                    purposeLabel: "Featured Vacancy + Fast-Track (1,500 ETB)",
                    title: "Featured Post Payment",
                  })
                }
                className="w-full py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-semibold transition-colors cursor-pointer"
              >
                {t(lang, "pay1500Etb")}
              </button>
            </div>

            {/* Omnichannel VIP Broadcast */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0A2540] dark:text-[#F59E0B]">
                  {t(lang, "vipPlan")}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {t(lang, "vipBroadcastTitle")}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">2,500</span>
                  <span className="text-xs font-bold text-slate-500">{t(lang, "perPriority")}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(lang, "vipPlanDesc")}
                </p>
                <ul className="space-y-2 text-xs pt-2">
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "trilingualBroadcastBullet")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "priorityPinBullet")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "directPhoneScreenBullet")}</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() =>
                  openPaymentModal({
                    sku: "social_broadcast_vip",
                    amount: 2500,
                    purpose: "social_broadcast",
                    purposeLabel: "VIP Omnichannel Broadcast (2,500 ETB)",
                    title: "VIP Broadcast Payment",
                  })
                }
                className="w-full py-3 rounded-2xl bg-[#0A2540] hover:bg-[#07192C] text-white dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                {t(lang, "pay2500Etb")}
              </button>
            </div>

            {/* Monthly Hotel & Corporate Retainer */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {t(lang, "retainerPlanTag")}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t(lang, "retainerPlanTitle")}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">5,000</span>
                  <span className="text-xs font-semibold text-slate-500">{t(lang, "perMonthLabel")}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(lang, "retainerPlanDesc")}
                </p>
                <ul className="space-y-2 text-xs pt-2">
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "retainerBullet1")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "retainerBullet2")}</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t(lang, "retainerBullet3")}</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() =>
                  openPaymentModal({
                    sku: "employer_subscription",
                    amount: 5000,
                    purpose: "employer_subscription",
                    purposeLabel: "Monthly Hotel & Corporate Retainer (5,000 ETB)",
                    title: "Corporate Retainer Subscription",
                  })
                }
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-[#0A2540] hover:text-white dark:bg-slate-800 dark:hover:bg-[#F59E0B] dark:hover:text-[#0B111B] text-slate-900 dark:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {t(lang, "pay5000Etb")}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. TELEGRAM COMMUNITY & ENTERPRISE CTA BANNER ── */}
      <section className="bg-[#0A2540] dark:bg-[#131D2D] border-y border-slate-200 dark:border-slate-800 py-14 sm:py-16 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <span className="inline-block px-3 py-1 rounded-md bg-white/10 text-amber-300 text-xs font-semibold">
            {t(lang, "connectWithAzmera")}
          </span>

          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            {t(lang, "telegramBannerTitle")}
          </h2>

          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t(lang, "telegramBannerDesc")}
          </p>

          <div className="pt-2 flex flex-wrap justify-center items-center gap-3">
            <button
              onClick={() => setTab("role-selection")}
              className="px-6 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-[#0B111B] font-semibold text-sm rounded-xl transition-colors cursor-pointer"
            >
              {t(lang, "getStarted")}
            </button>

            <a
              href={AZMERA_TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-xl border border-white/20 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t(lang, "joinTelegramBtn")}</span>
            </a>

            <button
              onClick={() => goEmployerTab("post-job", "Sign in as an Employer to post a job.")}
              className="px-6 py-3 bg-transparent hover:bg-white/10 text-slate-200 font-semibold text-sm rounded-xl transition-colors border border-white/20 cursor-pointer"
            >
              {t(lang, "postJobNavy")}
            </button>
          </div>
        </div>
      </section>

      {/* ── 9. PROFESSIONAL FOOTER ── */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060E18] pt-14 pb-20 lg:pb-14 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl overflow-hidden border-2 border-[#F59E0B] bg-white shadow-xs shrink-0">
                <img
                  src={`${BASE_PATH}/azmera-logo.png`}
                  alt="Azmera Logo"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="font-black text-base text-slate-900 dark:text-white">
                  Azmera<span className="text-[#D97706] dark:text-[#F59E0B]">Jobs</span>
                </span>
                <p className="text-[10px] text-[#B45309] dark:text-[#F59E0B] font-bold">
                  {t(lang, "tagline")}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t(lang, "footerDesc")}
            </p>
            <div className="flex items-center gap-2 pt-1 text-slate-700 dark:text-slate-300">
              <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="font-bold">+251 91 100 0000</span>
            </div>

            {/* Official Social Media Channels */}
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                {t(lang, "followConnect")}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  {
                    name: "Telegram",
                    href: AZMERA_TELEGRAM_URL,
                    label: "TG",
                    cls: "hover:bg-[#0088cc] hover:text-white hover:border-[#0088cc]",
                  },
                  {
                    name: "Facebook",
                    href: "https://facebook.com/AzmeraJobs",
                    label: "FB",
                    cls: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
                  },
                  {
                    name: "LinkedIn",
                    href: "https://linkedin.com/company/azmera-jobs",
                    label: "IN",
                    cls: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
                  },
                  {
                    name: "WhatsApp",
                    href: "https://wa.me/251911000000",
                    label: "WA",
                    cls: "hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
                  },
                  {
                    name: "TikTok",
                    href: "https://tiktok.com/@azmerajobs",
                    label: "TT",
                    cls: "hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900",
                  },
                  {
                    name: "YouTube",
                    href: "https://youtube.com/@azmerajobs",
                    label: "YT",
                    cls: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]",
                  },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    aria-label={`Azmera Jobs on ${s.name}`}
                    className={`px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-[10px] font-black text-slate-700 dark:text-slate-200 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs ${s.cls}`}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
              {t(lang, "forJobSeekersFooter")}
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setTab("search")} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t(lang, "browseAllVacancies")}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setFastTrackOnly(true);
                    setTab("search");
                  }}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t(lang, "fastTrackTab")}
                </button>
              </li>
              <li>
                <button onClick={() => setTab("role-selection")} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                  {t(lang, "createCandidateProfile")}
                </button>
              </li>
              <li>
                <a href={AZMERA_TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#F59E0B] transition-colors flex items-center gap-1">
                  {t(lang, "telegramJobAlerts")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
              {t(lang, "forEmployersHr")}
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => goEmployerTab("post-job")}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t(lang, "postVacancyLink")}
                </button>
              </li>
              <li>
                <button
                  onClick={() => goEmployerTab("manage-jobs")}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t(lang, "manageJobPostings")}
                </button>
              </li>
              <li>
                <button
                  onClick={() => goEmployerTab("applicants")}
                  className="hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  {t(lang, "preScreenedTalentSearch")}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
              {t(lang, "regionalHubs")}
            </h4>
            <ul className="space-y-2">
              <li>Addis Ababa (Bole, Kazanchis, Summit 72)</li>
              <li>Mekelle (Tigray Regional Center)</li>
              <li>Hawassa (Industrial &amp; Tourism)</li>
              <li>Dire Dawa (Commercial &amp; Trade)</li>
              <li className="pt-2 text-[11px] text-[#B45309] dark:text-[#F59E0B] font-bold">
                {t(lang, "languageLabel")}: English • አማርኛ • Afaan Oromo • ትግርኛ
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>{t(lang, "copyrightNotice")}</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => showToast("All candidate CVs and personal contact details are shared only with verified employers you apply to.", "info")}
              className="hover:underline cursor-pointer"
            >
              {t(lang, "privacyPolicy")}
            </button>
            <button
              type="button"
              onClick={() => showToast("Azmera Jobs requires transparent terms and prohibits charging candidates application fees.", "info")}
              className="hover:underline cursor-pointer"
            >
              {t(lang, "termsOfService")}
            </button>
            <button
              type="button"
              onClick={() => showToast(`Every vacancy and employer passes Azmera Admin verification before going live on ${AZMERA_TELEGRAM_HANDLE}.`, "info")}
              className="hover:underline cursor-pointer"
            >
              {t(lang, "verificationStandards")}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
