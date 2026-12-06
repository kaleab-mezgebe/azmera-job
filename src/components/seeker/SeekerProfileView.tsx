"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { apiFetchRaw } from "@/lib/api";
import { t } from "@/lib/i18n";
import { downloadDocumentOrSummary } from "@/lib/invoice";
import { isValidEthiopianPhone, isValidUrl } from "@/lib/validation";
import { ETHIOPIAN_LOCATIONS } from "@/data/mockData";
import { Candidate } from "@/types";
import ModalPortal from "@/components/common/ModalPortal";
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  UploadCloud,
  FileText,
  Plus,
  CheckCircle2,
  Edit3,
  Download,
  Trash2,
  Sparkles,
  Check,
  X,
} from "lucide-react";

function calculateProfileStrength(c: Candidate): number {
  let score = 20;
  if (c.name.trim().length >= 2 && c.title.trim().length >= 2 && c.phone.trim().length >= 8) score += 15;
  if ((c.bio || "").trim().length >= 20) score += 15;
  if ((c.skills || []).length >= 3) score += 10;
  if ((c.workHistory || []).length >= 1) score += 15;
  if ((c.education || []).length >= 1) score += 10;
  if (c.cvFileName && (c.cvList?.length || 1) >= 1) score += 10;
  if ((c.languages || []).length >= 1 || (c.portfolioLinks || []).length >= 1) score += 5;
  return Math.min(100, score);
}

export default function SeekerProfileView() {
  const { seeker, setSeeker, showToast, logout, lang } = useApp();

  const [isEditingHeader, setIsEditingHeader] = useState(false);
  const [headerName, setHeaderName] = useState(seeker.name);
  const [headerTitle, setHeaderTitle] = useState(seeker.title);
  const [headerLocation, setHeaderLocation] = useState(seeker.location);
  const [headerPhone, setHeaderPhone] = useState(seeker.phone);
  const [headerExpYears, setHeaderExpYears] = useState(seeker.experienceYears ?? 0);

  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioText, setBioText] = useState(seeker.bio);
  const [newSkill, setNewSkill] = useState("");
  const [desiredRole, setDesiredRole] = useState(seeker.preferences?.desiredRole || "Professional Specialist");
  const [desiredSalary, setDesiredSalary] = useState(seeker.preferences?.minSalary ?? 25000);

  // Work Experience editor state
  const [workFormOpen, setWorkFormOpen] = useState(false);
  const [editingWorkIdx, setEditingWorkIdx] = useState<number | null>(null);
  const [workRole, setWorkRole] = useState("");
  const [workCompany, setWorkCompany] = useState("");
  const [workDuration, setWorkDuration] = useState("");
  const [workDesc, setWorkDesc] = useState("");

  // Education editor state
  const [eduFormOpen, setEduFormOpen] = useState(false);
  const [editingEduIdx, setEditingEduIdx] = useState<number | null>(null);
  const [eduDegree, setEduDegree] = useState("");
  const [eduField, setEduField] = useState("");
  const [eduInstitution, setEduInstitution] = useState("");
  const [eduYear, setEduYear] = useState("2024");

  const [prevSeekerSync, setPrevSeekerSync] = useState({
    id: seeker.id,
    desiredRole: seeker.preferences?.desiredRole,
    minSalary: seeker.preferences?.minSalary,
    bio: seeker.bio,
    name: seeker.name,
    title: seeker.title,
    location: seeker.location,
    phone: seeker.phone,
    experienceYears: seeker.experienceYears,
  });

  if (
    prevSeekerSync.id !== seeker.id ||
    prevSeekerSync.desiredRole !== seeker.preferences?.desiredRole ||
    prevSeekerSync.minSalary !== seeker.preferences?.minSalary ||
    prevSeekerSync.bio !== seeker.bio ||
    prevSeekerSync.name !== seeker.name ||
    prevSeekerSync.title !== seeker.title ||
    prevSeekerSync.location !== seeker.location ||
    prevSeekerSync.phone !== seeker.phone ||
    prevSeekerSync.experienceYears !== seeker.experienceYears
  ) {
    setPrevSeekerSync({
      id: seeker.id,
      desiredRole: seeker.preferences?.desiredRole,
      minSalary: seeker.preferences?.minSalary,
      bio: seeker.bio,
      name: seeker.name,
      title: seeker.title,
      location: seeker.location,
      phone: seeker.phone,
      experienceYears: seeker.experienceYears,
    });
    setDesiredRole(seeker.preferences?.desiredRole || "Professional Specialist");
    setDesiredSalary(seeker.preferences?.minSalary ?? 25000);
    if (!isEditingBio) {
      setBioText(seeker.bio);
    }
    if (!isEditingHeader) {
      setHeaderName(seeker.name);
      setHeaderTitle(seeker.title);
      setHeaderLocation(seeker.location);
      setHeaderPhone(seeker.phone);
      setHeaderExpYears(seeker.experienceYears ?? 0);
    }
  }
  const [cvBuilderOpen, setCvBuilderOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCvBuilderOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const languages = seeker.languages && seeker.languages.length > 0
    ? seeker.languages
    : ["Amharic (Native)", "English (Fluent)"];
  const [newLang, setNewLang] = useState("");
  const portfolioLinks = seeker.portfolioLinks || [];
  const [newLinkPlatform, setNewLinkPlatform] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");

  const skills = seeker.skills || [];
  const workHistory = seeker.workHistory || [];
  const educationList = seeker.education || [];

  const persistCandidate = (nextCandidate: Candidate) => {
    setSeeker({
      ...nextCandidate,
      profileCompletion: calculateProfileStrength(nextCandidate),
    });
  };

  const handleSaveHeader = (e: React.FormEvent) => {
    e.preventDefault();
    if (headerName.trim().length < 2) {
      showToast("Full name must be at least 2 characters.", "error");
      return;
    }
    if (headerTitle.trim().length < 2) {
      showToast("Please enter your headline or job title.", "error");
      return;
    }
    if (!isValidEthiopianPhone(headerPhone)) {
      showToast("Enter a valid Ethiopian phone number (e.g. +251 91 123 4567).", "error");
      return;
    }
    const exp = Number(headerExpYears);
    if (!Number.isFinite(exp) || exp < 0 || exp > 60) {
      showToast("Years of experience must be between 0 and 60.", "error");
      return;
    }
    persistCandidate({
      ...seeker,
      name: headerName.trim(),
      title: headerTitle.trim(),
      location: headerLocation.trim() || seeker.location,
      phone: headerPhone.trim(),
      experienceYears: Math.round(exp),
    });
    setIsEditingHeader(false);
    showToast("Profile details saved!", "success");
  };

  const handleSaveBio = () => {
    if (bioText.trim().length < 10) {
      showToast("Please enter at least 10 characters for your summary bio.", "error");
      return;
    }
    persistCandidate({ ...seeker, bio: bioText.trim() });
    setIsEditingBio(false);
    showToast("Profile bio updated!", "success");
  };

  const handleOpenNewWork = () => {
    setEditingWorkIdx(null);
    setWorkRole("");
    setWorkCompany("");
    setWorkDuration("");
    setWorkDesc("");
    setWorkFormOpen(true);
  };

  const handleEditWork = (idx: number) => {
    const item = workHistory[idx];
    if (!item) return;
    setEditingWorkIdx(idx);
    setWorkRole(item.role);
    setWorkCompany(item.company);
    setWorkDuration(item.duration);
    setWorkDesc(item.description);
    setWorkFormOpen(true);
  };

  const handleSaveWork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workRole.trim() || !workCompany.trim() || !workDuration.trim()) {
      showToast("Role, company, and duration are required.", "error");
      return;
    }
    const entry = {
      role: workRole.trim(),
      company: workCompany.trim(),
      duration: workDuration.trim(),
      description: workDesc.trim() || "Key contributor in operations and delivery.",
    };
    const nextWork =
      editingWorkIdx !== null
        ? workHistory.map((w, i) => (i === editingWorkIdx ? entry : w))
        : [entry, ...workHistory];
    persistCandidate({ ...seeker, workHistory: nextWork });
    setWorkFormOpen(false);
    setEditingWorkIdx(null);
    showToast(editingWorkIdx !== null ? "Experience updated!" : "Work experience added!", "success");
  };

  const handleRemoveWork = (idx: number) => {
    persistCandidate({
      ...seeker,
      workHistory: workHistory.filter((_, i) => i !== idx),
    });
    showToast("Experience entry removed", "info");
  };

  const handleOpenNewEdu = () => {
    setEditingEduIdx(null);
    setEduDegree("");
    setEduField("");
    setEduInstitution("");
    setEduYear("2024");
    setEduFormOpen(true);
  };

  const handleEditEdu = (idx: number) => {
    const item = educationList[idx];
    if (!item) return;
    setEditingEduIdx(idx);
    setEduDegree(item.degree);
    setEduField(item.field);
    setEduInstitution(item.institution);
    setEduYear(item.graduationYear);
    setEduFormOpen(true);
  };

  const handleSaveEdu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eduDegree.trim() || !eduInstitution.trim() || !eduField.trim()) {
      showToast("Degree, field of study, and institution are required.", "error");
      return;
    }
    const entry = {
      degree: eduDegree.trim(),
      field: eduField.trim(),
      institution: eduInstitution.trim(),
      graduationYear: eduYear.trim() || "2024",
    };
    const nextEdu =
      editingEduIdx !== null
        ? educationList.map((ed, i) => (i === editingEduIdx ? entry : ed))
        : [entry, ...educationList];
    persistCandidate({ ...seeker, education: nextEdu });
    setEduFormOpen(false);
    setEditingEduIdx(null);
    showToast(editingEduIdx !== null ? "Education updated!" : "Education credential added!", "success");
  };

  const handleRemoveEdu = (idx: number) => {
    persistCandidate({
      ...seeker,
      education: educationList.filter((_, i) => i !== idx),
    });
    showToast("Education credential removed", "info");
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newSkill.trim();
    if (!cleaned) return;
    if (!skills.some((s) => s.toLowerCase() === cleaned.toLowerCase())) {
      persistCandidate({ ...seeker, skills: [...skills, cleaned] });
      setNewSkill("");
      showToast("Skill added!");
    } else {
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    persistCandidate({
      ...seeker,
      skills: skills.filter((s) => s !== skillToRemove),
    });
    showToast("Skill removed");
  };

  const handleCvReplace = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        showToast("CV file must be 5 MB or smaller.", "error");
        return;
      }
      const dataBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
        reader.onerror = () => reject(new Error("Read failed"));
        reader.readAsDataURL(file);
      }).catch(() => "");

      if (!dataBase64) {
        showToast("Could not read CV file.", "error");
        return;
      }

      try {
        const res = await apiFetchRaw("/api/uploads", {
          method: "POST",
          body: JSON.stringify({
            filename: file.name,
            mimeType: file.type || "application/pdf",
            dataBase64,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          file?: {
            originalName?: string;
            sizeLabel?: string;
            url?: string;
          };
        };
        if (!res.ok || !data?.ok || !data.file) {
          showToast(data?.error || "CV upload failed. Please sign in and retry.", "error");
          return;
        }
        const sizeStr = data.file.sizeLabel || `${Math.max(0.2, file.size / (1024 * 1024)).toFixed(1)} MB`;
        const newEntry = {
          id: `cv-${Date.now()}`,
          name: file.name,
          size: sizeStr,
          updatedAt: "Just now",
          url: data.file.url,
        };
        const existing =
          seeker.cvList || [{ id: "cv-1", name: seeker.cvFileName, size: seeker.cvFileSize, updatedAt: "Nov 2026" }];
        persistCandidate({
          ...seeker,
          cvFileName: file.name,
          cvFileSize: sizeStr,
          cvList: [newEntry, ...existing],
        });
        showToast("CV uploaded securely to Azmera storage!");
      } catch {
        showToast("Network error uploading CV.", "error");
      }
    }
  };

  const handleSelectPrimaryCv = (cv: { name: string; size: string }) => {
    persistCandidate({ ...seeker, cvFileName: cv.name, cvFileSize: cv.size });
    showToast(`Primary CV set to ${cv.name}`);
  };

  const handleDeleteCv = (cvId: string) => {
    const existing = seeker.cvList || [];
    if (existing.length <= 1) return;
    const remaining = existing.filter((c) => c.id !== cvId);
    const nextPrimary = remaining.find((c) => c.name === seeker.cvFileName) || remaining[0];
    persistCandidate({
      ...seeker,
      cvList: remaining,
      cvFileName: nextPrimary ? nextPrimary.name : seeker.cvFileName,
      cvFileSize: nextPrimary ? nextPrimary.size : seeker.cvFileSize,
    });
    showToast("CV removed from list", "info");
  };

  const handleAddLanguage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newLang.trim();
    if (!cleaned) return;
    if (languages.some((l) => l.toLowerCase() === cleaned.toLowerCase())) {
      setNewLang("");
      return;
    }
    persistCandidate({ ...seeker, languages: [...languages, cleaned] });
    setNewLang("");
    showToast("Language saved to your profile!", "success");
  };

  const handleRemoveLanguage = (langItem: string) => {
    persistCandidate({
      ...seeker,
      languages: languages.filter((l) => l !== langItem),
    });
    showToast("Language removed", "info");
  };

  const handleAddPortfolioLink = (e: React.FormEvent) => {
    e.preventDefault();
    const platform = newLinkPlatform.trim();
    const rawUrl = newLinkUrl.trim();
    const url = rawUrl && !/^https?:\/\//i.test(rawUrl) ? `https://${rawUrl}` : rawUrl;
    if (!platform || !isValidUrl(url)) {
      showToast("Please enter a platform name and valid URL (https://...).", "error");
      return;
    }
    persistCandidate({
      ...seeker,
      portfolioLinks: [...portfolioLinks, { platform, url }],
    });
    setNewLinkPlatform("");
    setNewLinkUrl("");
    showToast("Portfolio link saved to your profile!", "success");
  };

  const handleRemovePortfolioLink = (urlToRemove: string) => {
    persistCandidate({
      ...seeker,
      portfolioLinks: portfolioLinks.filter((link) => link.url !== urlToRemove),
    });
    showToast("Link removed", "info");
  };

  const handleSavePreferences = () => {
    const parsedSalary = Number(desiredSalary);
    if (!Number.isFinite(parsedSalary) || parsedSalary < 0) {
      showToast("Minimum expected salary must be 0 ETB or higher.", "error");
      return;
    }
    if (!desiredRole.trim()) {
      showToast("Please enter your desired job title.", "error");
      return;
    }
    persistCandidate({
      ...seeker,
      preferences: {
        desiredRole: desiredRole.trim(),
        minSalary: parsedSalary,
        preferredLocation: seeker.location,
      },
    });
    showToast("Job preferences saved!", "success");
  };

  return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto">
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <div className="relative">
              <img
                src={seeker.avatar}
                alt={seeker.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-[#0A2540] dark:border-[#F59E0B] shadow-md"
              />
              <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-[#0A2540] dark:bg-[#F59E0B] border-2 border-white dark:border-[#131D2D] flex items-center justify-center text-white dark:text-[#0A2540] text-[10px] font-black">
                <Check className="w-3 h-3" />
              </span>
            </div>

            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {seeker.name}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setHeaderName(seeker.name);
                    setHeaderTitle(seeker.title);
                    setHeaderLocation(seeker.location);
                    setHeaderPhone(seeker.phone);
                    setHeaderExpYears(seeker.experienceYears ?? 0);
                    setIsEditingHeader(!isEditingHeader);
                  }}
                  className="px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-[#F59E0B] text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditingHeader ? t(lang, "cancel") : "Edit Profile"}</span>
                </button>
              </div>
              <p className="text-sm font-semibold text-[#0A2540] dark:text-[#F59E0B]">{seeker.title} • {seeker.experienceYears} yrs exp</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                  {seeker.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                  {seeker.email}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#0A2540] dark:text-[#F59E0B]" />
                  {seeker.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Profile Strength Widget */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-center sm:text-right shrink-0">
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t(lang, "profileStrength")}
            </span>
            <div className="text-2xl font-extrabold text-[#0A2540] dark:text-[#F59E0B] my-0.5">
              {calculateProfileStrength(seeker)}%
            </div>
            <div className="w-36 h-2 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto sm:ml-auto overflow-hidden">
              <div
                className="h-full bg-[#0A2540] dark:bg-[#F59E0B] rounded-full"
                style={{ width: `${calculateProfileStrength(seeker)}%` }}
              />
            </div>
            <span className="text-[10px] text-[#0A2540] dark:text-[#FBBF24] font-semibold mt-1 block">
              Visible to top recruiters
            </span>
          </div>
        </div>

        {isEditingHeader && (
          <form onSubmit={handleSaveHeader} className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={headerName}
                onChange={(e) => setHeaderName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">Professional Headline / Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Senior React Engineer"
                value={headerTitle}
                onChange={(e) => setHeaderTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={headerPhone}
                onChange={(e) => setHeaderPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">City / Location</label>
              <select
                value={headerLocation}
                onChange={(e) => setHeaderLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none cursor-pointer"
              >
                {!ETHIOPIAN_LOCATIONS.includes(headerLocation) && headerLocation && (
                  <option value={headerLocation}>{headerLocation}</option>
                )}
                {ETHIOPIAN_LOCATIONS.filter((l) => !l.includes("All Locations")).map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">Years of Experience</label>
              <input
                type="number"
                min={0}
                max={60}
                value={headerExpYears}
                onChange={(e) => setHeaderExpYears(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="flex-1 py-2 px-4 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] font-bold cursor-pointer"
              >
                Save Profile
              </button>
              <button
                type="button"
                onClick={() => setIsEditingHeader(false)}
                className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Bio, Experience, Education */}
        <div className="lg:col-span-2 space-y-6">
          {/* About Me */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{t(lang, "aboutMe")}</h2>
              <button
                onClick={() => setIsEditingBio(!isEditingBio)}
                className="text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditingBio ? t(lang, "cancel") : t(lang, "edit")}</span>
              </button>
            </div>

            {isEditingBio ? (
              <div className="space-y-3">
                <textarea
                  rows={4}
                  value={bioText}
                  onChange={(e) => setBioText(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-[#0A2540] dark:focus:border-[#F59E0B] text-xs text-slate-900 dark:text-white outline-none leading-relaxed"
                />
                <button
                  onClick={handleSaveBio}
                  className="px-4 py-2 bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl cursor-pointer"
                >
                  {t(lang, "save")}
                </button>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {seeker.bio}
              </p>
            )}
          </div>

          {/* Work Experience */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {t(lang, "workExperience")} ({seeker.experienceYears})
                </h2>
              </div>
              <button
                type="button"
                onClick={handleOpenNewWork}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Experience</span>
              </button>
            </div>

            {workFormOpen && (
              <form onSubmit={handleSaveWork} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Job Title (e.g. Supervisor)"
                    value={workRole}
                    onChange={(e) => setWorkRole(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Organization Name"
                    value={workCompany}
                    onChange={(e) => setWorkCompany(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Duration (e.g. 2022 - Present)"
                    value={workDuration}
                    onChange={(e) => setWorkDuration(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Key achievements & daily responsibilities..."
                  value={workDesc}
                  onChange={(e) => setWorkDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                />
                <div className="flex items-center gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setWorkFormOpen(false);
                      setEditingWorkIdx(null);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] font-bold cursor-pointer"
                  >
                    {editingWorkIdx !== null ? "Update" : "Save Experience"}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {workHistory.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2">
                  No work experience added yet. Click &quot;Add Experience&quot; to strengthen your CV profile.
                </p>
              ) : (
                workHistory.map((work, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {work.role}
                        </h3>
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{work.company}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-md">
                          {work.duration}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleEditWork(idx)}
                          aria-label={`Edit ${work.role}`}
                          className="p-1 text-slate-400 hover:text-[#0A2540] dark:hover:text-[#F59E0B] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveWork(idx)}
                          aria-label={`Remove ${work.role}`}
                          className="p-1 text-slate-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
                      {work.description}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Education */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {t(lang, "educationCredentials")}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleOpenNewEdu}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Education</span>
              </button>
            </div>

            {eduFormOpen && (
              <form onSubmit={handleSaveEdu} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Degree / Certificate (e.g. BSc)"
                    value={eduDegree}
                    onChange={(e) => setEduDegree(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Field of Study (e.g. Computer Science)"
                    value={eduField}
                    onChange={(e) => setEduField(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Institution (e.g. Addis Ababa University)"
                    value={eduInstitution}
                    onChange={(e) => setEduInstitution(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Graduation Year (e.g. 2023)"
                    value={eduYear}
                    onChange={(e) => setEduYear(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setEduFormOpen(false);
                      setEditingEduIdx(null);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] font-bold cursor-pointer"
                  >
                    {editingEduIdx !== null ? "Update" : "Save Education"}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {educationList.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2">
                  No education credentials added yet. Click &quot;Add Education&quot; to list your university or diploma.
                </p>
              ) : (
                educationList.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          Class of {edu.graduationYear}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleEditEdu(idx)}
                          aria-label={`Edit ${edu.degree}`}
                          className="p-1 text-slate-400 hover:text-[#0A2540] dark:hover:text-[#F59E0B] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveEdu(idx)}
                          aria-label={`Remove ${edu.degree}`}
                          className="p-1 text-slate-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-[#0A2540] dark:text-sky-300">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{edu.field}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right 1 Col: CV & Skills */}
        <div className="space-y-6">
          {/* CV Card (Multiple CVs + Printable Builder) */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t(lang, "curriculumVitae")}
              </h2>
              <button
                type="button"
                onClick={() => setCvBuilderOpen(true)}
                className="text-[11px] font-bold text-[#0A2540] dark:text-[#F59E0B] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t(lang, "printResume")}</span>
              </button>
            </div>

            <div className="space-y-2">
              {(seeker.cvList && seeker.cvList.length > 0
                ? seeker.cvList
                : [{ id: "cv-1", name: seeker.cvFileName, size: seeker.cvFileSize, updatedAt: "Primary" }]
              ).map((cv) => {
                const isPrimary = cv.name === seeker.cvFileName;
                return (
                  <div
                    key={cv.id}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 transition-colors ${
                      isPrimary
                        ? "bg-amber-50/70 dark:bg-amber-950/30 border-[#F59E0B]"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-[#F59E0B]/50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectPrimaryCv(cv)}
                      className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#0A2540] text-white flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-[#F59E0B]" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-slate-900 dark:text-white truncate">
                          {cv.name}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          {isPrimary ? "Primary CV • " : ""}{cv.size} • {cv.updatedAt}
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (cv.url) {
                            downloadDocumentOrSummary(cv.name, "", cv.url);
                            showToast(`Downloading ${cv.name}!`, "success");
                          } else {
                            setCvBuilderOpen(true);
                          }
                        }}
                        className="p-2 rounded-xl bg-white dark:bg-slate-800 text-[#0A2540] dark:text-white hover:bg-[#0A2540] hover:text-white transition-colors cursor-pointer border border-slate-200 dark:border-slate-700 shrink-0"
                        title={t(lang, "downloadCV")}
                        aria-label={`${t(lang, "downloadCV")}: ${cv.name}`}
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      {(seeker.cvList?.length || 0) > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCv(cv.id)}
                          className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-400 hover:text-red-500 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700 shrink-0"
                          title="Delete CV"
                          aria-label={`Delete ${cv.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Replace / Add CV */}
            <label className="w-full py-2.5 px-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 hover:border-[#F59E0B] text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
              <UploadCloud className="w-4 h-4 text-[#F59E0B]" />
              <span>{t(lang, "replaceCv")} (PDF)</span>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleCvReplace}
                className="hidden"
              />
            </label>
          </div>

          {/* Skills Management */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Skills &amp; Proficiencies
            </h2>

            <form onSubmit={handleAddSkill} className="flex gap-2">
              <input
                type="text"
                placeholder="Add skill (e.g. Flutter, Docker)..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] rounded-xl text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#F59E0B] dark:text-[#0A2540]" />
              </button>
            </form>

            <div className="flex flex-wrap gap-2 pt-1">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="group px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200 dark:border-slate-700"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-slate-400 hover:text-red-500 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Languages & Dialects */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              {t(lang, "languagesFluency")}
            </h2>
            <form onSubmit={handleAddLanguage} className="flex gap-2">
              <input
                type="text"
                placeholder="Add language..."
                value={newLang}
                onChange={(e) => setNewLang(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
              />
              <button type="submit" className="px-3 py-1.5 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] rounded-xl text-xs font-bold cursor-pointer">
                <Plus className="w-3.5 h-3.5 text-[#F59E0B] dark:text-[#0A2540]" />
              </button>
            </form>
            <div className="flex flex-wrap gap-2">
              {languages.map((langItem) => (
                <span
                  key={langItem}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2"
                >
                  <span>{langItem}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveLanguage(langItem)}
                    aria-label={`Remove ${langItem}`}
                    className="text-slate-400 hover:text-red-500 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Job Preferences */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Job Preferences
            </h2>
            <div className="space-y-2 text-xs">
              <input
                type="text"
                value={desiredRole}
                onChange={(e) => setDesiredRole(e.target.value)}
                placeholder="Desired Role"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
              />
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={desiredSalary}
                  onChange={(e) => setDesiredSalary(Number(e.target.value))}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
                <span className="text-[11px] font-bold text-slate-500">ETB/mo</span>
              </div>
              <button
                type="button"
                onClick={handleSavePreferences}
                className="w-full py-2 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] font-bold cursor-pointer"
              >
                {t(lang, "save")}
              </button>
            </div>
          </div>

          {/* Professional Portfolio & Online Presence */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Portfolio &amp; External Links
            </h2>
            <form onSubmit={handleAddPortfolioLink} className="space-y-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Platform (e.g. GitHub, LinkedIn)"
                  value={newLinkPlatform}
                  onChange={(e) => setNewLinkPlatform(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
                <input
                  type="text"
                  placeholder="https://..."
                  value={newLinkUrl}
                  onChange={(e) => setNewLinkUrl(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] text-slate-800 dark:text-slate-200 font-bold cursor-pointer transition-colors"
              >
                + Add Portfolio Link
              </button>
            </form>
            <div className="space-y-2 text-xs">
              {portfolioLinks.length === 0 ? (
                <p className="text-[11px] text-slate-400">No external portfolio links added yet.</p>
              ) : (
                portfolioLinks.map((link) => (
                  <div
                    key={link.url}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2"
                  >
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 flex-1 hover:text-[#F59E0B] transition-colors"
                    >
                      <span className="font-bold text-slate-900 dark:text-white block truncate">
                        {link.platform}
                      </span>
                      <p className="text-[11px] text-slate-400 font-mono truncate">{link.url}</p>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleRemovePortfolioLink(link.url)}
                      aria-label={`Remove ${link.platform}`}
                      className="text-slate-400 hover:text-red-500 p-1 cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Privacy & Account Controls */}
          <div className="bg-white dark:bg-[#131D2D] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Privacy &amp; {t(lang, "accountSettings")}
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">
                    Discoverable in Talent Search
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Allow verified employers to invite you to apply.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={seeker.privacySettings?.allowDatabaseSearch ?? true}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setSeeker({
                      ...seeker,
                      privacySettings: {
                        hideContactUntilShortlisted: seeker.privacySettings?.hideContactUntilShortlisted ?? true,
                        allowDatabaseSearch: checked,
                      },
                    });
                    showToast(checked ? "Discoverable in candidate search" : "Profile set to private");
                  }}
                  className="w-4 h-4 accent-[#0A2540] dark:accent-[#F59E0B] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">
                    Mask Phone &amp; Email Until Interview
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Employers can only reach you via Azmera in-app messaging.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={seeker.privacySettings?.hideContactUntilShortlisted ?? true}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setSeeker({
                      ...seeker,
                      privacySettings: {
                        allowDatabaseSearch: seeker.privacySettings?.allowDatabaseSearch ?? true,
                        hideContactUntilShortlisted: checked,
                      },
                    });
                    showToast(checked ? "Contact details masked" : "Contact details visible");
                  }}
                  className="w-4 h-4 accent-[#0A2540] dark:accent-[#F59E0B] cursor-pointer"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={async () => {
                    if (!window.confirm("Deactivate your Azmera Jobs account and sign out?")) return;
                    try {
                      const res = await apiFetchRaw("/api/auth/deactivate", {
                        method: "POST",
                      });
                      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
                      if (!res.ok || !data?.ok) {
                        showToast(data?.error || "Could not deactivate account.", "error");
                        return;
                      }
                      showToast("Account deactivated. Signed out of session.", "info");
                      logout();
                    } catch {
                      showToast("Network error while deactivating account.", "error");
                    }
                  }}
                  className="w-full py-2 rounded-xl border border-red-200 dark:border-red-900 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 font-bold text-xs cursor-pointer transition-colors"
                >
                  {t(lang, "deactivateAccount")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Printable PDF CV Builder Modal */}
      {cvBuilderOpen && (
        <ModalPortal>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-builder-modal-title"
        >
          <div className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 id="cv-builder-modal-title" className="text-lg font-black text-slate-900 dark:text-white">{seeker.name} — CV Preview</h3>
                <p className="text-xs text-slate-500">{seeker.title} • {seeker.location}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    window.print();
                    showToast("Opened print / Save as PDF dialog!", "success");
                  }}
                  className="px-4 py-2 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] text-xs font-bold cursor-pointer"
                >
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setCvBuilderOpen(false)}
                  aria-label={t(lang, "closeModal")}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="font-extrabold text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider mb-1">Summary</h4>
                <p className="leading-relaxed">{seeker.bio}</p>
              </div>
              <div>
                <h4 className="font-extrabold text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider mb-1">Experience</h4>
                {workHistory.map((w, i) => (
                  <div key={i} className="mb-2">
                    <div className="font-bold text-slate-900 dark:text-white">{w.role} — {w.company} ({w.duration})</div>
                    <p>{w.description}</p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="font-extrabold text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider mb-1">Education</h4>
                {educationList.map((e, i) => (
                  <div key={i}>{e.degree} in {e.field} — {e.institution} ({e.graduationYear})</div>
                ))}
              </div>
              <div>
                <h4 className="font-extrabold text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider mb-1">Skills &amp; Languages</h4>
                <p>{skills.join(" • ")}</p>
                <p className="mt-1">{languages.join(" • ")}</p>
              </div>
            </div>
          </div>
        </div>
        </ModalPortal>
      )}
    </div>
  );
}
