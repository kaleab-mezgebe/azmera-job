"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { t, tCategory, tWorkplaceType, tJobType } from "@/lib/i18n";
import { MOCK_CATEGORIES, ETHIOPIAN_LOCATIONS } from "@/data/mockData";
import { BASE_PATH, AZMERA_TELEGRAM_HANDLE, AZMERA_TELEGRAM_URL } from "@/lib/constants";
import { formatSalaryRange } from "@/lib/validation";
import {
  TelebirrBrandIcon,
  CbeBrandIcon,
  MpesaBrandIcon,
  ChapaBrandIcon,
} from "@/components/common/PaymentBrandIcons";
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
    siteCms,
    lang,
  } = useApp();

  const getPartnerIcon = (iconName: string) => {
    switch (iconName) {
      case "Landmark":
        return Landmark;
      case "CreditCard":
        return CreditCard;
      case "Globe2":
        return Globe2;
      case "Users":
        return Users;
      case "Code":
        return Code;
      default:
        return Building2;
    }
  };

  const goEmployerTab = (targetTab: string, customMsg?: string) => {
    if (role === "employer") {
      setTab(targetTab);
    } else {
      try {
        window.sessionStorage.setItem("azm_signin_role", "employer");
      } catch {
        // ignore storage errors
      }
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
      {/* ── OPTIONAL CMS ANNOUNCEMENT BANNER ── */}
      {siteCms.announcement.enabled && siteCms.announcement.text && (
        <div className="bg-[#0A2540] dark:bg-[#131D2D] border-b border-slate-200 dark:border-slate-800 text-white py-2 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-center">
            {siteCms.announcement.badge && (
              <span className="px-2 py-0.5 rounded-md bg-[#F59E0B] text-[#0B111B] text-[10px] font-black uppercase">
                {siteCms.announcement.badge}
              </span>
            )}
            <span className="font-medium text-slate-100">{siteCms.announcement.text}</span>
            {siteCms.announcement.ctaLabel && (
              <button
                type="button"
                onClick={() => {
                  if (siteCms.announcement.ctaTab === "post-job") {
                    goEmployerTab("post-job");
                  } else if (siteCms.announcement.ctaTab === "pricing") {
                    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                  } else {
                    setTab(siteCms.announcement.ctaTab);
                  }
                }}
                className="font-bold text-[#F59E0B] hover:underline cursor-pointer inline-flex items-center gap-1"
              >
                <span>{siteCms.announcement.ctaLabel}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── 1. HERO SECTION ── */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B111B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
            <span>{siteCms.hero.eyebrowOverride || t(lang, "heroBadge")}</span>
          </div>

          {/* Centered Editorial Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#0A2540] dark:text-white tracking-tight leading-[1.12] max-w-4xl mx-auto">
            {siteCms.hero.titlePart1Override || t(lang, "heroTitlePart1")}
            <br />
            <span className="text-[#D97706] dark:text-[#F59E0B] inline-block mt-1 sm:mt-2">
              {siteCms.hero.titlePart2Override || t(lang, "heroTitlePart2")}
            </span>
          </h1>

          {/* Centered Subtitle */}
          <p className="text-sm sm:text-base max-w-2xl mx-auto mt-5 text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {siteCms.hero.subtitleOverride || t(lang, "heroSubtitle")}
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
            {siteCms.hero.popularTags.map((term) => (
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
          {siteCms.hero.showStatsStrip && (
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
                {siteCms.hero.verifiedRateLabel || "100%"}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                {t(lang, "adminVerifiedLabel")}
              </div>
            </div>
          </div>
          )}

          {/* Azmera Job Matchmaking Banner */}
          {siteCms.matchmakingBanner.enabled && (
          <div className="mt-10 max-w-4xl mx-auto p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#131D2D] flex flex-col md:flex-row items-center justify-between gap-5 text-left">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-white shrink-0">
                <img
                  src={`${BASE_PATH}/azmera-logo.png`}
                  alt={`${siteCms.brand.siteName} Logo`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {siteCms.matchmakingBanner.title}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {siteCms.matchmakingBanner.badge || t(lang, "verifiedOnly")}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-md leading-relaxed">
                  {siteCms.matchmakingBanner.descriptionOverride || t(lang, "jobMatchDesc")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0">
              <a
                href={siteCms.brand.telegramUrl || AZMERA_TELEGRAM_URL}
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
          )}
        </div>
      </section>

      {/* ── 2. TRUSTED BY INDUSTRY LEADERS & ENTERPRISES ── */}
      {siteCms.sections.showTrustedBy && (
      <section className="py-9 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B111B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-5">
            {t(lang, "trustedBy")}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-center justify-center">
            {siteCms.trustedPartners.map((co) => {
              const Icon = getPartnerIcon(co.icon);
              return (
                <button
                  type="button"
                  key={co.id}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] hover:border-slate-300 dark:hover:border-slate-600 transition-colors flex items-center gap-2.5 text-left group cursor-pointer"
                  onClick={() => {
                    setFastTrackOnly(false);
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
      )}

      {/* ── 3. THE AZMERA RECRUITMENT ADVANTAGE ── */}
      {siteCms.sections.showAdvantageBento && (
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
                {siteCms.hero.topCompRangeOverride || t(lang, "compRangeVal")}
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
                  {siteCms.regionalHubs.map((h) => h.city).join(" · ")}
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
              {siteCms.regionalHubs.map((hub) => (
                <div
                  key={hub.id}
                  className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-center font-semibold text-slate-700 dark:text-slate-200"
                >
                  {hub.city}{hub.countLabel?.trim() ? ` (${hub.countLabel})` : ""}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ── 4. FEATURED VACANCIES WITH INTERACTIVE SECTOR TABS ── */}
      {siteCms.sections.showFeaturedJobs && (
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
      )}

      {/* ── 5. TOP PRE-SCREENED ETHIOPIAN TALENT SHOWCASE (TECH RECRUITER STYLE) ── */}
      {siteCms.sections.showTalentPool && (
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
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] text-xs font-bold text-slate-800 dark:text-white transition-colors cursor-pointer"
                >
                  {t(lang, "requestCandidateProfile")}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* ── 6. TWO AUDIENCES: HOW AZMERA WORKS (DUAL FLOW) ── */}
      {siteCms.sections.showHowItWorks && (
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
                    {item.desc.includes("@Azmera_Jobs") ? (
                      <>
                        {item.desc.split("@Azmera_Jobs")[0]}
                        <a
                          href="https://t.me/Azmera_Jobs"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#0A2540] dark:text-[#F59E0B] underline hover:opacity-80"
                        >
                          t.me/Azmera_Jobs
                        </a>
                        {item.desc.split("@Azmera_Jobs").slice(1).join("@Azmera_Jobs")}
                      </>
                    ) : (
                      item.desc
                    )}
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
                    {item.desc.includes("@Azmera_Jobs") ? (
                      <>
                        {item.desc.split("@Azmera_Jobs")[0]}
                        <a
                          href="https://t.me/Azmera_Jobs"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#0A2540] dark:text-[#F59E0B] underline hover:opacity-80"
                        >
                          t.me/Azmera_Jobs
                        </a>
                        {item.desc.split("@Azmera_Jobs").slice(1).join("@Azmera_Jobs")}
                      </>
                    ) : (
                      item.desc
                    )}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      )}

      {/* ── 7. CLIENT & CANDIDATE TESTIMONIALS ── */}
      {siteCms.sections.showTestimonials && (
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
          {siteCms.testimonials.map((testi) => (
            <div
              key={testi.id}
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
      )}

      {/* ── PRICING & PAYMENT GATEWAYS (TELEBIRR, CBE, M-PESA) ── */}
      {siteCms.sections.showPricing && (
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
            <div className="p-5 rounded-3xl bg-white dark:bg-[#131D2D] border border-sky-500/30 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <TelebirrBrandIcon className="w-12 h-12 shrink-0 shadow-sm" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">telebirr</h3>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded shrink-0">Fast</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Merchant ID: <strong>{siteCms.paymentChannels.telebirrMerchantId}</strong> • {siteCms.paymentChannels.telebirrShortCode}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#00AEEF] dark:text-sky-400 whitespace-nowrap shrink-0">
                SuperApp QR
              </span>
            </div>

            {/* CBE Bank Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <CbeBrandIcon className="w-12 h-12 shrink-0 shadow-sm" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">CBE &amp; CBE Birr</h3>
                    <span className="text-[10px] font-bold text-[#6E1448] dark:text-[#F59E0B] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded shrink-0">#1 Bank</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Acc: <strong>{siteCms.paymentChannels.cbeAccountNumber}</strong>
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#6E1448] dark:text-[#F59E0B] whitespace-nowrap shrink-0">
                Mobile &amp; USSD
              </span>
            </div>

            {/* M-Pesa Card */}
            <div className="p-5 rounded-3xl bg-white dark:bg-[#131D2D] border border-emerald-500/30 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <MpesaBrandIcon className="w-12 h-12 shrink-0 shadow-sm" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">M-Pesa Safaricom</h3>
                    <span className="text-[10px] font-bold text-[#00A859] bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded shrink-0">1-Tap</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Till / Shortcode: <strong>{siteCms.paymentChannels.mpesaShortcode}</strong>
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#00A859] dark:text-emerald-400 inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                <ChapaBrandIcon className="w-4 h-4 shrink-0" />
                <span>Chapa STK</span>
              </span>
            </div>
          </div>

          {/* Pricing Grid (CMS Configured, Localized & Server Enforced) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteCms.pricingPlans.map((plan) => {
              const planMeta = (() => {
                if (plan.sku === "job_post_standard") {
                  return {
                    badge: !plan.badge || plan.badge === "Standard Post" ? t(lang, "standardPostBadge") : plan.badge,
                    title: !plan.title || plan.title === "Standard Vacancy" ? t(lang, "standardVacancyTitle") : plan.title,
                    period: !plan.periodLabel || plan.periodLabel === "ETB / 30 Days" ? t(lang, "per30Days") : plan.periodLabel,
                    desc: !plan.description || plan.description.startsWith("Ideal for single role hiring") ? t(lang, "standardPlanDesc") : plan.description,
                    bullets:
                      plan.bullets[0] === "Live on portal for 30 days"
                        ? [t(lang, "liveOnPortal30Days"), t(lang, "candidateAppDashboard"), t(lang, "payViaLocalGateways")]
                        : plan.bullets,
                    cta: !plan.ctaLabel || plan.ctaLabel === "Choose Standard (500 ETB)" ? t(lang, "chooseStandard") : plan.ctaLabel,
                  };
                }
                if (plan.sku === "job_post_featured") {
                  return {
                    badge: !plan.badge || plan.badge === "Featured Job Listing" ? t(lang, "featuredListingBadge") : plan.badge,
                    title: !plan.title || plan.title === "Featured + Fast-Track" ? t(lang, "featuredVacancyTitle") : plan.title,
                    period: !plan.periodLabel || plan.periodLabel === "ETB / 30 Days" ? t(lang, "per30Days") : plan.periodLabel,
                    desc: !plan.description || plan.description.startsWith("Maximum visibility with gold badge") ? t(lang, "featuredPlanDesc") : plan.description,
                    bullets:
                      plan.bullets[0] === "Gold FEATURED badge pinned at top"
                        ? [t(lang, "featuredBadgeBullet"), t(lang, "telegramChannelAlertBullet"), t(lang, "talentMatch48hBullet")]
                        : plan.bullets,
                    cta:
                      !plan.ctaLabel ||
                      plan.ctaLabel === "Pay 1,500 ETB" ||
                      plan.ctaLabel.startsWith("Pay 1,500 ETB")
                        ? t(lang, "pay1500Etb")
                        : plan.ctaLabel,
                  };
                }
                if (plan.sku === "social_broadcast_vip") {
                  return {
                    badge: !plan.badge || plan.badge === "Mega Broadcast & Placement" ? t(lang, "megaBroadcastBadge") : plan.badge,
                    title: !plan.title || plan.title === "VIP Mega Broadcast" ? t(lang, "vipBroadcastTitle") : plan.title,
                    period: !plan.periodLabel || plan.periodLabel === "ETB / Priority" ? t(lang, "perPriority") : plan.periodLabel,
                    desc: !plan.description || plan.description.startsWith("Multi-lingual broadcast across Telegram") ? t(lang, "vipPlanDesc") : plan.description,
                    bullets:
                      plan.bullets[0]?.startsWith("Multilingual broadcast")
                        ? [t(lang, "trilingualBroadcastBullet"), t(lang, "priorityPinBullet"), t(lang, "directPhoneScreenBullet")]
                        : plan.bullets,
                    cta:
                      !plan.ctaLabel ||
                      plan.ctaLabel === "Pay 2,500 ETB" ||
                      plan.ctaLabel.startsWith("Pay 2,500 ETB")
                        ? t(lang, "pay2500Etb")
                        : plan.ctaLabel,
                  };
                }
                return {
                  badge: !plan.badge || plan.badge === "CORPORATE RETAINER" ? t(lang, "retainerPlanTag") : plan.badge,
                  title: !plan.title || plan.title === "Monthly Hotel & Corporate Retainer" ? t(lang, "retainerPlanTitle") : plan.title,
                  period: !plan.periodLabel || plan.periodLabel === "ETB / Per Month" ? t(lang, "perMonthLabel") : plan.periodLabel,
                  desc: !plan.description || plan.description.startsWith("Unlimited monthly hiring partnership") ? t(lang, "retainerPlanDesc") : plan.description,
                  bullets:
                    plan.bullets[0] === "Unlimited job vacancy postings per month"
                      ? [t(lang, "retainerBullet1"), t(lang, "retainerBullet2"), t(lang, "retainerBullet3")]
                      : plan.bullets,
                  cta: !plan.ctaLabel || plan.ctaLabel === "Pay 5,000 ETB" ? t(lang, "pay5000Etb") : plan.ctaLabel,
                };
              })();

              return (
              <div
                key={plan.sku}
                className={`p-6 rounded-2xl bg-white dark:bg-[#131D2D] shadow-xs flex flex-col justify-between space-y-4 relative ${
                  plan.highlighted
                    ? "border-2 border-[#0A2540] dark:border-[#F59E0B] shadow-sm"
                    : "border border-slate-200 dark:border-slate-800"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] text-[10px] font-bold rounded-md uppercase whitespace-nowrap">
                    {t(lang, "mostPopular")}
                  </div>
                )}
                <div className="space-y-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      plan.highlighted
                        ? "text-[#D97706] dark:text-[#F59E0B]"
                        : plan.sku === "employer_subscription"
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {planMeta.badge}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">{planMeta.title}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900 dark:text-white">
                      {plan.priceEtb.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{planMeta.period}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {planMeta.desc}
                  </p>
                  <ul className="space-y-2 text-xs pt-2">
                    {planMeta.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openPaymentModal({
                      sku: plan.sku,
                      amount: plan.priceEtb,
                      purpose: plan.purpose,
                      purposeLabel: `${planMeta.title} (${plan.priceEtb.toLocaleString()} ETB)`,
                      title: `${planMeta.title} Payment`,
                    })
                  }
                  className={`w-full px-5 py-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    plan.highlighted
                      ? "bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B]"
                      : plan.sku === "social_broadcast_vip"
                        ? "bg-[#0A2540] hover:bg-[#07192C] text-white dark:bg-slate-800 dark:hover:bg-slate-700 font-bold"
                        : "bg-slate-100 hover:bg-[#0A2540] hover:text-white dark:bg-slate-800 dark:hover:bg-[#F59E0B] dark:hover:text-[#0B111B] text-slate-900 dark:text-white"
                  }`}
                >
                  {planMeta.cta}
                </button>
              </div>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* ── 8. TELEGRAM COMMUNITY & ENTERPRISE CTA BANNER ── */}
      {siteCms.sections.showTelegramBanner && (
      <section className="bg-[#0A2540] dark:bg-[#131D2D] border-y border-slate-200 dark:border-slate-800 py-14 sm:py-16 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <span className="inline-block px-3 py-1 rounded-md bg-white/10 text-amber-300 text-xs font-semibold">
            {t(lang, "connectWithAzmera")} ({siteCms.brand.telegramHandle || AZMERA_TELEGRAM_HANDLE})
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
              href={siteCms.brand.telegramUrl || AZMERA_TELEGRAM_URL}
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
      )}

      {/* ── 9. PROFESSIONAL FOOTER ── */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060E18] pt-14 pb-20 lg:pb-14 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl overflow-hidden border-2 border-[#F59E0B] bg-white shadow-xs shrink-0">
                <img
                  src={`${BASE_PATH}/azmera-logo.png`}
                  alt={`${siteCms.brand.siteName} Logo`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="font-black text-base text-slate-900 dark:text-white">
                  {siteCms.brand.siteName && siteCms.brand.siteName !== "Azmera Jobs" ? (
                    siteCms.brand.siteName
                  ) : (
                    <>
                      Azmera<span className="text-[#D97706] dark:text-[#F59E0B]">Jobs</span>
                    </>
                  )}
                </span>
                <p className="text-[10px] text-[#B45309] dark:text-[#F59E0B] font-bold">
                  {siteCms.brand.tagline && siteCms.brand.tagline !== "Ethiopia's Hiring Network"
                    ? siteCms.brand.tagline
                    : t(lang, "tagline")}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {siteCms.footer.descriptionOverride || t(lang, "footerDesc")}
            </p>
            <div className="flex items-center gap-2 pt-1 text-slate-700 dark:text-slate-300">
              <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="font-bold">{siteCms.brand.supportPhone || "+251 91 100 0000"}</span>
            </div>

            {/* Official Social Media Channels */}
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                {t(lang, "followConnect")}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {siteCms.footer.socialLinks
                  .filter((s) => s.enabled)
                  .map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.name}
                      aria-label={`${siteCms.brand.siteName} on ${s.name}`}
                      className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-[10px] font-black text-slate-700 dark:text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0B111B] shadow-2xs"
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
                <a href={siteCms.brand.telegramUrl || AZMERA_TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#F59E0B] transition-colors flex items-center gap-1">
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
                  onClick={() => goEmployerTab("talent-sourcing")}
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
              {siteCms.regionalHubs.map((hub) => (
                <li key={hub.id}>{hub.label}</li>
              ))}
              <li className="pt-2 text-[11px] text-[#B45309] dark:text-[#F59E0B] font-bold">
                {t(lang, "languageLabel")}: English • አማርኛ • Afaan Oromo • ትግርኛ
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>{siteCms.footer.copyrightOverride || t(lang, "copyrightNotice")}</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => showToast(siteCms.footer.privacyPolicyText, "info")}
              className="hover:underline cursor-pointer"
            >
              {t(lang, "privacyPolicy")}
            </button>
            <button
              type="button"
              onClick={() => showToast(siteCms.footer.termsOfServiceText, "info")}
              className="hover:underline cursor-pointer"
            >
              {t(lang, "termsOfService")}
            </button>
            <button
              type="button"
              onClick={() => showToast(siteCms.footer.verificationStandardsText, "info")}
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
