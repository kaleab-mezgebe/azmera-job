"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { SiteCmsConfig, CmsPartner } from "@/types";
import {
  Globe2,
  Layout,
  CreditCard,
  MessageSquareQuote,
  Share2,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  Eye,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

type CmsSubTab = "branding" | "sections" | "pricing" | "footer";

export default function AdminCmsEditor() {
  const { siteCms, updateSiteCms, resetSiteCms, setTab } = useApp();

  const [draft, setDraft] = useState<SiteCmsConfig>(() => structuredClone(siteCms));
  const [syncedAt, setSyncedAt] = useState<string | undefined>(siteCms.updatedAt);
  const [activeSubTab, setActiveSubTab] = useState<CmsSubTab>("branding");
  const [saving, setSaving] = useState(false);
  const [newTag, setNewTag] = useState("");

  if (siteCms.updatedAt !== syncedAt) {
    setSyncedAt(siteCms.updatedAt);
    setDraft(structuredClone(siteCms));
  }

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    await updateSiteCms(draft);
    setSaving(false);
  };

  const handleReset = async () => {
    if (!window.confirm("Restore Landing & Portal CMS settings back to default Azmera copy?")) return;
    setSaving(true);
    await resetSiteCms();
    setSaving(false);
  };

  return (
    <div className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs p-5 sm:p-6 space-y-6">
      {/* Header + Action Buttons */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[#0A2540] dark:text-[#F59E0B] text-[10px] font-black uppercase tracking-wider">
            Dynamic Landing &amp; Portal CMS
          </span>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
            Landing Page, Brand &amp; Pricing Control Center
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure announcements, hero copy, section visibility, trusted partners, testimonials, ETB pricing plans, and footer links in real time.
            {siteCms.updatedAt ? ` Last saved: ${new Date(siteCms.updatedAt).toLocaleString()}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("landing")}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview Landing</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleReset()}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-red-600 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="px-4 py-2 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? "Publishing..." : "Save & Publish Live"}</span>
          </button>
        </div>
      </div>

      {/* CMS Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "branding" as const, label: "Brand, Banner & Hero", Icon: Layout },
          { id: "sections" as const, label: "Sections, Partners & Testimonials", Icon: MessageSquareQuote },
          { id: "pricing" as const, label: "Pricing & Gateways", Icon: CreditCard },
          { id: "footer" as const, label: "Footer, Regions & Policies", Icon: Share2 },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveSubTab(item.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeSubTab === item.id
                ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B]"
                : "bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
            }`}
          >
            <item.Icon className="w-3.5 h-3.5" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* ── TAB 1: BRAND, ANNOUNCEMENT & HERO ── */}
        {activeSubTab === "branding" && (
          <div className="space-y-6">
            {/* Announcement Strip */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                    <span>Top Announcement Banner</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Show a pinned campaign alert above the Hero section across the landing page.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.announcement.enabled}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        announcement: { ...draft.announcement, enabled: e.target.checked },
                      })
                    }
                    className="w-4 h-4 accent-[#0A2540] dark:accent-[#F59E0B]"
                  />
                  <span>{draft.announcement.enabled ? "Enabled (Live)" : "Hidden"}</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Badge</label>
                  <input
                    type="text"
                    value={draft.announcement.badge}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        announcement: { ...draft.announcement, badge: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Message</label>
                  <input
                    type="text"
                    value={draft.announcement.text}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        announcement: { ...draft.announcement, text: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">CTA Link &amp; Target</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={draft.announcement.ctaLabel}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          announcement: { ...draft.announcement, ctaLabel: e.target.value },
                        })
                      }
                      placeholder="CTA Label"
                      className="flex-1 min-w-0 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                    />
                    <select
                      value={draft.announcement.ctaTab}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          announcement: {
                            ...draft.announcement,
                            ctaTab: e.target.value as SiteCmsConfig["announcement"]["ctaTab"],
                          },
                        })
                      }
                      className="px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                    >
                      <option value="search">Search</option>
                      <option value="pricing">Pricing</option>
                      <option value="role-selection">Register</option>
                      <option value="post-job">Post Job</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Global Brand & Contact Info */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                <span>Portal Brand Identity &amp; Support Contacts</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Site Name</label>
                  <input
                    type="text"
                    value={draft.brand.siteName}
                    onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, siteName: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Brand Tagline</label>
                  <input
                    type="text"
                    value={draft.brand.tagline}
                    onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, tagline: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Support Phone</label>
                  <input
                    type="text"
                    value={draft.brand.supportPhone}
                    onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, supportPhone: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Support Email</label>
                  <input
                    type="email"
                    value={draft.brand.supportEmail}
                    onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, supportEmail: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Telegram Handle</label>
                  <input
                    type="text"
                    value={draft.brand.telegramHandle}
                    onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, telegramHandle: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Telegram URL</label>
                  <input
                    type="url"
                    value={draft.brand.telegramUrl}
                    onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, telegramUrl: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Hero Copy & Matchmaking Overrides */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-4">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Hero Section Copy Overrides</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Leave any override field blank to keep automatic 4-language (EN / AM / OM / TI) localized copy.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Eyebrow Badge Override</label>
                  <input
                    type="text"
                    placeholder="Auto (localized default)"
                    value={draft.hero.eyebrowOverride}
                    onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, eyebrowOverride: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Top Compensation Range Override</label>
                  <input
                    type="text"
                    placeholder="Auto (e.g. 15,000 - 195,000 ETB / month)"
                    value={draft.hero.topCompRangeOverride}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, topCompRangeOverride: e.target.value } })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Headline Line 1 Override</label>
                  <input
                    type="text"
                    placeholder="Auto (localized default)"
                    value={draft.hero.titlePart1Override}
                    onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, titlePart1Override: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Headline Accent Line 2 Override</label>
                  <input
                    type="text"
                    placeholder="Auto (localized default)"
                    value={draft.hero.titlePart2Override}
                    onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, titlePart2Override: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hero Subtitle Override</label>
                  <textarea
                    rows={2}
                    placeholder="Auto (localized default)"
                    value={draft.hero.subtitleOverride}
                    onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, subtitleOverride: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>

              {/* Popular Search Chips */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
                <span className="block font-bold text-slate-700 dark:text-slate-300">Popular Search Suggestion Chips</span>
                <div className="flex flex-wrap gap-2">
                  {draft.hero.popularTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#131D2D] border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        aria-label={`Remove tag ${tag}`}
                        onClick={() =>
                          setDraft({
                            ...draft,
                            hero: {
                              ...draft.hero,
                              popularTags: draft.hero.popularTags.filter((item) => item !== tag),
                            },
                          })
                        }
                        className="text-slate-400 hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 max-w-md">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add suggestion chip..."
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = newTag.trim();
                      if (!clean || draft.hero.popularTags.includes(clean)) return;
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, popularTags: [...draft.hero.popularTags, clean] },
                      });
                      setNewTag("");
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Matchmaking Banner */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                <label className="inline-flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.matchmakingBanner.enabled}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        matchmakingBanner: { ...draft.matchmakingBanner, enabled: e.target.checked },
                      })
                    }
                    className="w-4 h-4 accent-[#0A2540] dark:accent-[#F59E0B]"
                  />
                  <span>Show Matchmaking Banner</span>
                </label>
                <input
                  type="text"
                  value={draft.matchmakingBanner.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      matchmakingBanner: { ...draft.matchmakingBanner, title: e.target.value },
                    })
                  }
                  placeholder="Matchmaking Card Title"
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                />
                <input
                  type="text"
                  value={draft.matchmakingBanner.badge}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      matchmakingBanner: { ...draft.matchmakingBanner, badge: e.target.value },
                    })
                  }
                  placeholder="Matchmaking Badge"
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: SECTIONS, PARTNERS & TESTIMONIALS ── */}
        {activeSubTab === "sections" && (
          <div className="space-y-6">
            {/* Section Visibility */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Landing Section Visibility</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: "showStatsStrip" as const, label: "Hero Stats Strip", isHero: true },
                  { key: "showTrustedBy" as const, label: "Trusted Enterprises", isHero: false },
                  { key: "showAdvantageBento" as const, label: "Recruitment Advantage", isHero: false },
                  { key: "showFeaturedJobs" as const, label: "Featured Vacancies", isHero: false },
                  { key: "showTalentPool" as const, label: "Talent Showcase", isHero: false },
                  { key: "showHowItWorks" as const, label: "How Azmera Works", isHero: false },
                  { key: "showTestimonials" as const, label: "Testimonials", isHero: false },
                  { key: "showPricing" as const, label: "ETB Pricing & Gateways", isHero: false },
                  { key: "showTelegramBanner" as const, label: "Telegram CTA Banner", isHero: false },
                ].map((item) => {
                  const checked = item.isHero
                    ? draft.hero.showStatsStrip
                    : draft.sections[item.key as keyof SiteCmsConfig["sections"]];
                  return (
                    <label
                      key={item.key}
                      className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (item.isHero) {
                            setDraft({ ...draft, hero: { ...draft.hero, showStatsStrip: e.target.checked } });
                          } else {
                            setDraft({
                              ...draft,
                              sections: { ...draft.sections, [item.key]: e.target.checked },
                            });
                          }
                        }}
                        className="w-4 h-4 accent-[#0A2540] dark:accent-[#F59E0B]"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Trusted Enterprises Editor */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Trusted Partners Strip ({draft.trustedPartners.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      trustedPartners: [
                        ...draft.trustedPartners,
                        { id: `p-${Date.now()}`, name: "New Partner", tag: "Enterprise Hiring", icon: "Building2" },
                      ],
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Partner</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {draft.trustedPartners.map((p, idx) => (
                  <div
                    key={p.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] flex flex-wrap items-center gap-2"
                  >
                    <input
                      type="text"
                      value={p.name}
                      onChange={(e) => {
                        const next = [...draft.trustedPartners];
                        next[idx] = { ...p, name: e.target.value };
                        setDraft({ ...draft, trustedPartners: next });
                      }}
                      placeholder="Partner Name"
                      className="flex-1 min-w-[120px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    />
                    <input
                      type="text"
                      value={p.tag}
                      onChange={(e) => {
                        const next = [...draft.trustedPartners];
                        next[idx] = { ...p, tag: e.target.value };
                        setDraft({ ...draft, trustedPartners: next });
                      }}
                      placeholder="Sector Tag"
                      className="flex-1 min-w-[110px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    />
                    <select
                      value={p.icon}
                      onChange={(e) => {
                        const next = [...draft.trustedPartners];
                        next[idx] = { ...p, icon: e.target.value as CmsPartner["icon"] };
                        setDraft({ ...draft, trustedPartners: next });
                      }}
                      className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    >
                      <option value="Building2">Building</option>
                      <option value="Landmark">Bank</option>
                      <option value="CreditCard">FinTech</option>
                      <option value="Globe2">NGO / Global</option>
                      <option value="Users">Relief / Team</option>
                      <option value="Code">Tech</option>
                    </select>
                    <button
                      type="button"
                      aria-label={`Remove ${p.name}`}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          trustedPartners: draft.trustedPartners.filter((item) => item.id !== p.id),
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Editor */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Client &amp; Candidate Testimonials ({draft.testimonials.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      testimonials: [
                        ...draft.testimonials,
                        {
                          id: `t-${Date.now()}`,
                          quote: "Verified fast-track placement with transparent salary terms.",
                          name: "New Reviewer",
                          title: "HR Manager",
                          company: "Partner Organization",
                          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
                        },
                      ],
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Testimonial</span>
                </button>
              </div>
              <div className="space-y-3">
                {draft.testimonials.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] space-y-2.5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => {
                          const next = [...draft.testimonials];
                          next[idx] = { ...item, name: e.target.value };
                          setDraft({ ...draft, testimonials: next });
                        }}
                        placeholder="Reviewer Name"
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                      />
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...draft.testimonials];
                          next[idx] = { ...item, title: e.target.value };
                          setDraft({ ...draft, testimonials: next });
                        }}
                        placeholder="Role / Title"
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                      />
                      <input
                        type="text"
                        value={item.company}
                        onChange={(e) => {
                          const next = [...draft.testimonials];
                          next[idx] = { ...item, company: e.target.value };
                          setDraft({ ...draft, testimonials: next });
                        }}
                        placeholder="Company"
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                      />
                      <div className="flex items-center gap-1.5">
                        <input
                          type="url"
                          value={item.avatar}
                          onChange={(e) => {
                            const next = [...draft.testimonials];
                            next[idx] = { ...item, avatar: e.target.value };
                            setDraft({ ...draft, testimonials: next });
                          }}
                          placeholder="Avatar URL"
                          className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                        />
                        <button
                          type="button"
                          aria-label={`Delete testimonial by ${item.name}`}
                          onClick={() =>
                            setDraft({
                              ...draft,
                              testimonials: draft.testimonials.filter((tItem) => tItem.id !== item.id),
                            })
                          }
                          className="p-1.5 text-slate-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      value={item.quote}
                      onChange={(e) => {
                        const next = [...draft.testimonials];
                        next[idx] = { ...item, quote: e.target.value };
                        setDraft({ ...draft, testimonials: next });
                      }}
                      placeholder="Quote text..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 3: PRICING & ETHIOPIAN GATEWAYS ── */}
        {activeSubTab === "pricing" && (
          <div className="space-y-6">
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Payment Gateway Merchant Details (Displayed on Landing &amp; Checkout)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Telebirr Merchant ID</label>
                  <input
                    type="text"
                    value={draft.paymentChannels.telebirrMerchantId}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        paymentChannels: { ...draft.paymentChannels, telebirrMerchantId: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Telebirr USSD</label>
                  <input
                    type="text"
                    value={draft.paymentChannels.telebirrShortCode}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        paymentChannels: { ...draft.paymentChannels, telebirrShortCode: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">CBE Account #</label>
                  <input
                    type="text"
                    value={draft.paymentChannels.cbeAccountNumber}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        paymentChannels: { ...draft.paymentChannels, cbeAccountNumber: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">CBE Birr Merchant ID</label>
                  <input
                    type="text"
                    value={draft.paymentChannels.cbeMerchantId}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        paymentChannels: { ...draft.paymentChannels, cbeMerchantId: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">M-Pesa Paybill / Till</label>
                  <input
                    type="text"
                    value={draft.paymentChannels.mpesaShortcode}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        paymentChannels: { ...draft.paymentChannels, mpesaShortcode: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.pricingPlans.map((plan, idx) => (
                <div
                  key={plan.sku}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B111B] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-mono text-[11px] font-bold text-[#B45309] dark:text-[#F59E0B]">
                      SKU: {plan.sku}
                    </span>
                    <label className="inline-flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(plan.highlighted)}
                        onChange={(e) => {
                          const next = [...draft.pricingPlans];
                          next[idx] = { ...plan, highlighted: e.target.checked };
                          setDraft({ ...draft, pricingPlans: next });
                        }}
                        className="accent-[#0A2540] dark:accent-[#F59E0B]"
                      />
                      <span>Highlight Popular</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Plan Title</label>
                      <input
                        type="text"
                        value={plan.title}
                        onChange={(e) => {
                          const next = [...draft.pricingPlans];
                          next[idx] = { ...plan, title: e.target.value };
                          setDraft({ ...draft, pricingPlans: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category Badge</label>
                      <input
                        type="text"
                        value={plan.badge}
                        onChange={(e) => {
                          const next = [...draft.pricingPlans];
                          next[idx] = { ...plan, badge: e.target.value };
                          setDraft({ ...draft, pricingPlans: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Price (ETB · Server Enforced)
                      </label>
                      <input
                        type="number"
                        min={50}
                        max={250000}
                        placeholder="0"
                        value={plan.priceEtb === 0 ? "" : plan.priceEtb}
                        onChange={(e) => {
                          const next = [...draft.pricingPlans];
                          next[idx] = { ...plan, priceEtb: e.target.value === "" ? 0 : Number(e.target.value) };
                          setDraft({ ...draft, pricingPlans: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-900 dark:text-white font-bold outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Billing Period Label</label>
                      <input
                        type="text"
                        value={plan.periodLabel}
                        onChange={(e) => {
                          const next = [...draft.pricingPlans];
                          next[idx] = { ...plan, periodLabel: e.target.value };
                          setDraft({ ...draft, pricingPlans: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={plan.description}
                      onChange={(e) => {
                        const next = [...draft.pricingPlans];
                        next[idx] = { ...plan, description: e.target.value };
                        setDraft({ ...draft, pricingPlans: next });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Feature Bullets (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={plan.bullets.join("\n")}
                      onChange={(e) => {
                        const next = [...draft.pricingPlans];
                        next[idx] = {
                          ...plan,
                          bullets: e.target.value.split("\n"),
                        };
                        setDraft({ ...draft, pricingPlans: next });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">CTA Button Label</label>
                    <input
                      type="text"
                      value={plan.ctaLabel}
                      onChange={(e) => {
                        const next = [...draft.pricingPlans];
                        next[idx] = { ...plan, ctaLabel: e.target.value };
                        setDraft({ ...draft, pricingPlans: next });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 4: FOOTER, REGIONAL HUBS & POLICIES ── */}
        {activeSubTab === "footer" && (
          <div className="space-y-6">
            {/* Regional Hubs */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Ethiopian Regional Hiring Hubs ({draft.regionalHubs.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      regionalHubs: [
                        ...draft.regionalHubs,
                        { id: `h-${Date.now()}`, city: "Bahir Dar", label: "Bahir Dar (Amhara Regional Hub)", countLabel: "180+" },
                      ],
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Hub</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {draft.regionalHubs.map((hub, idx) => (
                  <div
                    key={hub.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] flex flex-wrap items-center gap-2"
                  >
                    <input
                      type="text"
                      value={hub.city}
                      onChange={(e) => {
                        const next = [...draft.regionalHubs];
                        next[idx] = { ...hub, city: e.target.value };
                        setDraft({ ...draft, regionalHubs: next });
                      }}
                      placeholder="City"
                      className="w-28 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    />
                    <input
                      type="text"
                      value={hub.countLabel}
                      onChange={(e) => {
                        const next = [...draft.regionalHubs];
                        next[idx] = { ...hub, countLabel: e.target.value };
                        setDraft({ ...draft, regionalHubs: next });
                      }}
                      placeholder="3,100+"
                      className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    />
                    <input
                      type="text"
                      value={hub.label}
                      onChange={(e) => {
                        const next = [...draft.regionalHubs];
                        next[idx] = { ...hub, label: e.target.value };
                        setDraft({ ...draft, regionalHubs: next });
                      }}
                      placeholder="Footer description"
                      className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${hub.city}`}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          regionalHubs: draft.regionalHubs.filter((item) => item.id !== hub.id),
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Footer Social Channels</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {draft.footer.socialLinks.map((link, idx) => (
                  <div
                    key={link.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] flex items-center gap-2"
                  >
                    <input
                      type="checkbox"
                      checked={link.enabled}
                      aria-label={`Enable ${link.name}`}
                      onChange={(e) => {
                        const next = [...draft.footer.socialLinks];
                        next[idx] = { ...link, enabled: e.target.checked };
                        setDraft({ ...draft, footer: { ...draft.footer, socialLinks: next } });
                      }}
                      className="w-4 h-4 accent-[#0A2540] dark:accent-[#F59E0B]"
                    />
                    <span className="font-bold text-slate-900 dark:text-white w-20 truncate">{link.name}</span>
                    <input
                      type="url"
                      value={link.href}
                      onChange={(e) => {
                        const next = [...draft.footer.socialLinks];
                        next[idx] = { ...link, href: e.target.value };
                        setDraft({ ...draft, footer: { ...draft.footer, socialLinks: next } });
                      }}
                      className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Policies & Footer Overrides */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Footer Text &amp; Policy Notices</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Footer Description Override</label>
                  <input
                    type="text"
                    placeholder="Auto (localized default)"
                    value={draft.footer.descriptionOverride}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, descriptionOverride: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Copyright Notice Override</label>
                  <input
                    type="text"
                    placeholder="Auto (localized default)"
                    value={draft.footer.copyrightOverride}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, copyrightOverride: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Privacy Policy Notice</label>
                  <textarea
                    rows={2}
                    value={draft.footer.privacyPolicyText}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, privacyPolicyText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Terms of Service Notice</label>
                  <textarea
                    rows={2}
                    value={draft.footer.termsOfServiceText}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, termsOfServiceText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Verification Standards Notice</label>
                  <textarea
                    rows={2}
                    value={draft.footer.verificationStandardsText}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, verificationStandardsText: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Changes sync to PostgreSQL `site_settings` and update public visitors &amp; pricing checkout immediately.</span>
          </span>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? "Publishing..." : "Save & Publish Live"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
