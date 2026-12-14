"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { isTodayOrFutureDate } from "@/lib/validation";
import { Job, JobType, ExperienceLevel, JobAttachment } from "@/types";
import { ETHIOPIAN_LOCATIONS, MOCK_CATEGORIES } from "@/data/mockData";
import { AZMERA_TELEGRAM_HANDLE } from "@/lib/constants";
import WordDocumentEditor from "./WordDocumentEditor";
import RichDocumentRenderer from "@/components/common/RichDocumentRenderer";
import ModalPortal from "@/components/common/ModalPortal";
import {
  Briefcase,
  MapPin,
  Calendar,
  Sparkles,
  CheckCircle2,
  Eye,
  Plus,
  Trash2,
  X,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Zap,
  FileText,
  Check,
  Clock,
  Star,
  Landmark,
  Building2,
  Code,
} from "lucide-react";

const WORKING_HOUR_PRESETS = [
  "Full-time (8:00 AM - 5:00 PM EAT)",
  "Flexible / Hybrid Hours",
  "Shift-based (Morning / Evening)",
  "Part-time (20 hrs/week)",
  "Weekend / Night Shift",
] as const;

function toDateInputValue(raw?: string): string {
  if (!raw) return new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) return new Date(parsed).toISOString().slice(0, 10);
  return new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
}

export default function PostJobView() {
  const {
    company,
    postNewJob,
    updateJob,
    editingJob,
    setEditingJob,
    setTab,
    showToast,
    openPaymentModal,
    retainerSubscription,
    siteCms,
    lang,
  } = useApp();

  const [step, setStep] = useState<1 | 2>(1);
  const [title, setTitle] = useState(editingJob?.title || "");
  const [category, setCategory] = useState(editingJob?.category || "Software & IT");
  const [workplaceType, setWorkplaceType] = useState<"On-site" | "Hybrid" | "Remote">(editingJob?.workplaceType || "Hybrid");
  const [type, setType] = useState<JobType>(editingJob?.type || "Full-time");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    editingJob?.experienceLevel || "Mid Level (2-4 yrs)"
  );
  const [workingHours, setWorkingHours] = useState<string>(
    editingJob?.workingHours || WORKING_HOUR_PRESETS[0]
  );
  const [location, setLocation] = useState(editingJob?.location || "Addis Ababa (Bole)");
  const [salaryMin, setSalaryMin] = useState<number>(editingJob?.salaryMin || 35000);
  const [salaryMax, setSalaryMax] = useState<number>(editingJob?.salaryMax || 55000);
  const [salaryPeriod, setSalaryPeriod] = useState<"monthly" | "yearly">(editingJob?.salaryPeriod || "monthly");
  const [deadline, setDeadline] = useState(() => toDateInputValue(editingJob?.deadline));
  const [selectedPackage, setSelectedPackage] = useState<"standard" | "featured" | "vip_broadcast">(editingJob?.packageType || "featured");
  const [postMode, setPostMode] = useState<"express" | "advanced">("express");
  const [openingsCount, setOpeningsCount] = useState<number>(editingJob?.openingsCount || 1);
  const [isDirectApply, setIsDirectApply] = useState<boolean>(editingJob?.directAgentApply ?? true);
  const [forwardingTelegram, setForwardingTelegram] = useState<string>(editingJob?.forwardingTelegram || "");
  const [forwardingWhatsApp, setForwardingWhatsApp] = useState<string>(editingJob?.forwardingWhatsApp || "");

  const [description, setDescription] = useState(
    editingJob?.description ||
      `# Position Overview\n\nOutline the primary objectives, daily responsibilities, and working environment of this role.\n\n### Key Expectations:\n• Coordinate with department supervisors and team members.\n• Deliver work on schedule with strong attention to quality.\n• Maintain professionalism and clear communication.`
  );
  const [attachments, setAttachments] = useState<JobAttachment[]>(
    editingJob?.attachments || []
  );
  const [flyerImage, setFlyerImage] = useState<string | undefined>(undefined);

  const [responsibilities, setResponsibilities] = useState<string[]>([
    "Build high-performance, responsive web interfaces using modern frameworks.",
    "Collaborate with product designers and backend engineers in agile sprints.",
  ]);
  const [newResp, setNewResp] = useState("");

  const [qualifications, setQualifications] = useState<string[]>([
    "BSc in Computer Science, Software Engineering, or related technical field.",
    "2+ years practical engineering experience in web or mobile application development.",
  ]);
  const [newQual, setNewQual] = useState("");

  const [skills, setSkills] = useState<string[]>([
    "TypeScript",
    "React / Next.js",
    "Tailwind CSS",
  ]);
  const [newSkill, setNewSkill] = useState("");

  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  useEffect(() => {
    if (!isPreviewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPreviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreviewOpen]);

  const handleAiGenerateDescription = () => {
    const jobTitle = title.trim() || "Senior Full Stack Software Engineer";
    if (!title.trim()) setTitle(jobTitle);

    setIsAiGenerating(true);
    showToast(`Drafting description for "${jobTitle}" with AI...`, "info");

    setTimeout(() => {
      setIsAiGenerating(false);
      setDescription(
        `# ${jobTitle}
## ${company.name} • ${location}

### Executive Role Summary:
We are seeking an exceptionally talented and motivated **${jobTitle}** to join our team at ${company.name}. In this role, you will lead high-impact initiatives, uphold organizational standards, and collaborate closely with team leadership to drive excellence.

### Key Responsibilities & Deliverables:
• Spearhead daily operational tasks and oversee end-to-end execution of core deliverables.
• Partner with multidisciplinary staff to streamline organizational workflows.
• Ensure adherence to Ethiopian regulatory benchmarks, compliance, and quality standards.
• Mentor junior personnel and contribute to ongoing team development and knowledge sharing.

### Compensation & Benefits:
• Competitive monthly salary: **${salaryMin.toLocaleString()} - ${salaryMax.toLocaleString()} ETB**
• Health coverage and statutory employment benefits
• Fast-track career advancement in a premier Ethiopian organization.`
      );

      setResponsibilities([
        `Execute end-to-end responsibilities related to ${jobTitle}.`,
        "Collaborate with internal departments and regional operational leadership.",
        "Deliver progress reports and KPIs aligned with company targets.",
        "Participate in sprint planning and daily standups.",
      ]);

      setQualifications([
        "Bachelor's degree or equivalent accredited qualification in a relevant discipline.",
        "2+ years proven operational experience in a fast-paced environment.",
        "Fluency in English and Amharic (both written and oral).",
        "Strong interpersonal communication, leadership, and problem-solving skills.",
      ]);

      setSkills([
        "Operational Leadership",
        "Strategic Planning",
        "Team Collaboration",
        "Amharic & English Communication",
      ]);

      showToast(`AI drafted full description & requirements for "${jobTitle}"!`, "success");
    }, 700);
  };

  const handleApplyTemplate = (templateType: "tdrf" | "skylight" | "fintech") => {
    if (templateType === "tdrf") {
      setTitle("Executive Director (Consultant) - TDRF");
      setCategory("Operations & Management");
      setLocation("Mekelle, Tigray (with field travel)");
      setWorkplaceType("On-site");
      setType("Contract");
      setExperienceLevel("Lead / Director");
      setSalaryMin(140000);
      setSalaryMax(195000);
      setFlyerImage(
        "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&auto=format&fit=crop&q=80"
      );
      setDescription(
        `# Executive Director (Consultant)
## Tigray Disaster Relief Fund (TDRF) • Mekelle, Tigray

> 📢 **WE'RE HIRING! JOIN THE TDRF TEAM**
> Tigray Disaster Relief Fund is looking for passionate, committed, and motivated individuals who want to make a meaningful impact. We are growing our team and seeking people who share our commitment to humanitarian service, community empowerment, and supporting vulnerable populations.

---

### Key Assignment Details:
• **Location:** Mekelle, Tigray, Ethiopia (with field travel across regional woredas)
• **Duration:** Six-month consultancy, with high possibility of extension
• **Start Date:** ASAP (Immediate deployment)
• **Monthly Compensation:** 140,000 - 195,000 ETB + field travel allowances

---

### Core Objectives & Responsibilities:
1. Provide executive leadership and oversight for all TDRF emergency relief and recovery programs across Tigray.
2. Lead operational implementation, ensuring accountability, timely reporting, and high humanitarian standards.
3. Liaise with diaspora leadership, international donors, UN agencies, and local community-based organizations.
4. Coordinate field missions, rapid vulnerability assessments, and transparent distribution networks.

> ⚡ **FAST-TRACK RECRUITMENT NOTICE**
> Qualified candidates can submit their CV below or apply directly via Azmera Job Connect on Telegram (${AZMERA_TELEGRAM_HANDLE}).`
      );
      setAttachments([
        {
          id: "att-tdrf-1",
          name: "TDRF_Executive_Director_Terms_of_Reference.pdf",
          size: "1.4 MB",
          type: "pdf",
          url: "#",
        },
        {
          id: "att-tdrf-2",
          name: "TDRF_Humanitarian_Framework_2026.docx",
          size: "620 KB",
          type: "docx",
          url: "#",
        },
      ]);
      setResponsibilities([
        "Provide executive leadership and oversight for all TDRF emergency relief programs.",
        "Lead operational implementation ensuring high humanitarian standards.",
        "Liaise with diaspora leadership, international donors, and UN agencies.",
        "Oversee financial budgets, compliance, and transparent reporting.",
      ]);
      setQualifications([
        "Master's degree in Humanitarian Affairs, Development Studies, or related field.",
        "7+ years of senior executive or program management experience.",
        "Deep understanding of the humanitarian landscape in Tigray.",
        "Fluency in English and Tigrigna is required.",
      ]);
      setSkills(["Executive Leadership", "Humanitarian Relief", "Program Management", "Tigrigna"]);
      showToast("Loaded TDRF Humanitarian Circular Template with full Word formatting!");
    } else if (templateType === "skylight") {
      setTitle("Hospitality & Hotel Specialists (124 Vacancies)");
      setCategory("Hospitality & Tourism");
      setLocation("Bole Skylight, Addis Ababa");
      setWorkplaceType("On-site");
      setType("Full-time");
      setExperienceLevel("Mid Level (2-4 yrs)");
      setSalaryMin(28000);
      setSalaryMax(48000);
      setFlyerImage(
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80"
      );
      setDescription(
        `# Ethiopian Skylight Hotel • Mass Recruitment Drive
## 124 Diverse Hospitality & Operations Vacancies

Ethiopian Skylight Hotel (Africa's largest 5-star hotel with 1,024 luxury rooms) invites qualified professionals to join our world-class team across diverse departments.

---

### Openings Breakdown:
| Department / Position | Number of Vacancies | Experience Required |
| :--- | :--- | :--- |
| Food & Beverage Captains | 28 Openings | 2+ years 5-star service |
| Guest Reception & Concierge | 32 Openings | Fluent English + Amharic |
| Banquet & Event Coordinators | 24 Openings | Large conference experience |
| Housekeeping & Facility Attendants | 40 Openings | TVET certificate / High School |

> 🎁 **EMPLOYEE BENEFITS:**
> • Free international staff dining & luxury transport shuttle
> • Subsidized family health insurance coverage
> • World-class Ethiopian Airlines hospitality training certifications`
      );
      setAttachments([
        {
          id: "att-sky-1",
          name: "Skylight_Hotel_124_Openings_Intake_Guide.pdf",
          size: "2.1 MB",
          type: "pdf",
          url: "#",
        },
      ]);
      setSkills(["Guest Services", "Front Desk", "Food & Beverage", "Banquet Operations"]);
      showToast("Loaded Hospitality Hotel Template!");
    } else {
      setTitle("Senior Full Stack Software Engineer");
      setCategory("Software & IT");
      setLocation("Addis Ababa (Bole)");
      setWorkplaceType("Hybrid");
      setType("Full-time");
      setExperienceLevel("Senior Level (5+ yrs)");
      setSalaryMin(50000);
      setSalaryMax(75000);
      setDescription(
        `# Senior Full Stack Engineer (Next.js & Python)
## Enterprise Digital Payments & FinTech Switch

We are building high-resilience payment infrastructure powering digital commerce across Ethiopia.

### Technical Stack & Architecture:
• **Frontend:** Next.js 15, TypeScript, Tailwind CSS, Turbopack
• **Backend:** Python, FastAPI, PostgreSQL, Redis, Kafka
• **Integrations:** EthSwitch, Telebirr API, CBE Birr, Visa / Mastercard

> 🚀 **EQUITY & PERKS:**
> • Competitive monthly ETB base salary with annual FX bonus
> • Brand new Apple MacBook Pro M3
> • Flexible hybrid work model (2 days office in Bole, 3 days remote)`
      );
      showToast("Loaded FinTech Engineering Template!");
    }
  };

  const handleAddResp = () => {
    if (newResp.trim()) {
      setResponsibilities([...responsibilities, newResp.trim()]);
      setNewResp("");
    }
  };

  const handleAddQual = () => {
    if (newQual.trim()) {
      setQualifications([...qualifications, newQual.trim()]);
      setNewQual("");
    }
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const formattedDeadline = (() => {
    const ms = Date.parse(deadline);
    if (Number.isNaN(ms)) return deadline;
    return new Date(ms).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  })();

  const validateJobFields = (requireDeadlineAndDesc: boolean): boolean => {
    const cleanTitle = title.trim();
    if (!cleanTitle || cleanTitle.length < 3) {
      showToast("Please enter a Job title (at least 3 characters).", "error");
      return false;
    }
    if (cleanTitle.length > 100) {
      showToast("Job title cannot exceed 100 characters.", "error");
      return false;
    }
    if (salaryMin < 0 || salaryMax < 0 || Number(salaryMax) < Number(salaryMin)) {
      showToast("Maximum salary (ETB) must be greater than or equal to minimum salary.", "error");
      return false;
    }
    if (!Number.isFinite(openingsCount) || openingsCount < 1) {
      showToast("Number of openings must be at least 1.", "error");
      return false;
    }
    if (!requireDeadlineAndDesc) return true;

    if (!deadline.trim() || !isTodayOrFutureDate(deadline)) {
      showToast("Please select a valid Deadline (today or a future date).", "error");
      return false;
    }
    if (!workingHours.trim() || workingHours.trim().length < 3) {
      showToast("Please specify valid Working hours.", "error");
      return false;
    }
    if (!description.trim() || description.trim().length < 20) {
      showToast("Please provide Role & requirements description (at least 20 characters).", "error");
      return false;
    }
    return true;
  };

  const handleGoToReview = () => {
    if (!validateJobFields(true)) return;
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveDraft = () => {
    if (!validateJobFields(false)) return;
    if (editingJob) {
      updateJob(editingJob.id, {
        title,
        location,
        workplaceType,
        category,
        type,
        experienceLevel,
        workingHours,
        salaryMin: Number(salaryMin),
        salaryMax: Number(salaryMax),
        salaryPeriod,
        description,
        deadline: formattedDeadline,
        status: "Draft",
        openingsCount: Number(openingsCount) || 1,
        directAgentApply: isDirectApply,
        forwardingTelegram: forwardingTelegram.trim() || undefined,
        forwardingWhatsApp: forwardingWhatsApp.trim() || undefined,
      });
    } else {
      postNewJob({
        title,
        companyId: company.id,
        companyName: company.name,
        companyLogo: company.logo,
        verified: company.verified,
        location,
        workplaceType,
        category,
        type,
        experienceLevel,
        workingHours,
        salaryMin: Number(salaryMin),
        salaryMax: Number(salaryMax),
        salaryCurrency: "ETB",
        salaryPeriod,
        description,
        responsibilities: responsibilities.length ? responsibilities : ["Deliver quality operations."],
        qualifications: qualifications.length ? qualifications : ["Relevant qualifications."],
        skills: skills.length ? skills : ["Communication", "Problem Solving"],
        deadline: formattedDeadline,
        status: "Draft",
        featured: false,
        packageType: selectedPackage,
        paymentStatus: "unpaid",
        openingsCount: Number(openingsCount) || 1,
        directAgentApply: isDirectApply,
        forwardingTelegram: forwardingTelegram.trim() || undefined,
        forwardingWhatsApp: forwardingWhatsApp.trim() || undefined,
      });
    }
    setTab("manage-jobs");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      handleGoToReview();
      return;
    }
    if (!title.trim() || !description.trim() || !deadline.trim() || !workingHours.trim()) {
      showToast("Please complete all required (*) job details.", "error");
      setStep(1);
      return;
    }

    if (editingJob) {
      updateJob(editingJob.id, {
        title,
        location,
        workplaceType,
        category,
        type,
        experienceLevel,
        workingHours,
        salaryMin: Number(salaryMin),
        salaryMax: Number(salaryMax),
        salaryPeriod,
        description,
        richDescriptionHtml: description,
        responsibilities: responsibilities.length ? responsibilities : ["Deliver quality operations."],
        qualifications: qualifications.length ? qualifications : ["Relevant qualifications."],
        skills: skills.length ? skills : ["Communication", "Problem Solving"],
        deadline: formattedDeadline,
        status: "Active",
        featured: selectedPackage !== "standard",
        packageType: selectedPackage,
        openingsCount: Number(openingsCount) || 1,
        directAgentApply: isDirectApply,
        forwardingTelegram: forwardingTelegram.trim() || undefined,
        forwardingWhatsApp: forwardingWhatsApp.trim() || undefined,
      });
      setTab("manage-jobs");
      return;
    }

    const baseJobPayload = {
      title,
      companyId: company.id,
      companyName: company.name,
      companyLogo: company.logo,
      verified: company.verified,
      location,
      workplaceType,
      category,
      type,
      experienceLevel,
      workingHours,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      salaryCurrency: "ETB",
      salaryPeriod,
      description,
      richDescriptionHtml: description,
      attachments: attachments.length ? attachments : undefined,
      flyerImage: flyerImage || undefined,
      responsibilities: responsibilities.length ? responsibilities : ["Deliver quality operations."],
      qualifications: qualifications.length ? qualifications : ["Relevant qualifications."],
      skills: skills.length ? skills : ["Communication", "Problem Solving"],
      deadline: formattedDeadline,
      status: "Active" as const,
      featured: selectedPackage !== "standard" || Boolean(retainerSubscription?.active),
      packageType: selectedPackage,
      openingsCount: Number(openingsCount) || 1,
      directAgentApply: isDirectApply,
      forwardingTelegram: forwardingTelegram.trim() || undefined,
      forwardingWhatsApp: forwardingWhatsApp.trim() || undefined,
    };

    // Active Monthly Hotel & Corporate Retainer grants unlimited postings without per-post Chapa payment
    if (retainerSubscription?.active && selectedPackage !== "vip_broadcast") {
      postNewJob({
        ...baseJobPayload,
        featured: true,
        paymentStatus: "paid",
        retainerCovered: true,
        useRetainer: true,
      });
      setTab("manage-jobs");
      return;
    }

    const standardCms = siteCms.pricingPlans.find((p) => p.sku === "job_post_standard");
    const featuredCms = siteCms.pricingPlans.find((p) => p.sku === "job_post_featured");
    const vipCms = siteCms.pricingPlans.find((p) => p.sku === "social_broadcast_vip");

    const pkgPrice =
      selectedPackage === "standard"
        ? standardCms?.priceEtb ?? 500
        : selectedPackage === "featured"
          ? featuredCms?.priceEtb ?? 1500
          : vipCms?.priceEtb ?? 2500;

    const pkgTitle =
      selectedPackage === "standard"
        ? `${standardCms?.title || "Standard Vacancy Post"} (${pkgPrice.toLocaleString()} ETB)`
        : selectedPackage === "featured"
          ? `${featuredCms?.title || "Featured + Fast-Track Match"} (${pkgPrice.toLocaleString()} ETB)`
          : `${vipCms?.title || "Omnichannel VIP Broadcast"} (${pkgPrice.toLocaleString()} ETB)`;

    openPaymentModal({
      sku:
        selectedPackage === "standard"
          ? "job_post_standard"
          : selectedPackage === "featured"
            ? "job_post_featured"
            : "social_broadcast_vip",
      amount: pkgPrice,
      purpose:
        selectedPackage === "standard"
          ? "job_post_standard"
          : selectedPackage === "featured"
            ? "job_post_featured"
            : "social_broadcast",
      purposeLabel: `${pkgTitle} • "${title}"`,
      title: `Submit Vacancy for Admin Approval (${pkgTitle})`,
      description: `Settle your payment via Telebirr, CBE Bank, or M-Pesa. Once verified, your vacancy is queued for Azmera Admin approval and ${AZMERA_TELEGRAM_HANDLE} broadcast.`,
      metadata: {
        jobTitle: title,
        packageType: selectedPackage,
      },
      pendingJobData: baseJobPayload,
      onSuccess: (tx) => {
        postNewJob({
          ...baseJobPayload,
          paymentStatus: "paid",
          paymentTxRef: tx.referenceNumber,
        });

        setTab("manage-jobs");
      },
    });
  };

  return (
    <div className="space-y-6 pb-20 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-[#0A2540] dark:text-[#FBBF24] uppercase tracking-wider">
            Talent Acquisition Form
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {editingJob ? t(lang, "editVacancy") : t(lang, "postNewVacancy")}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Reach thousands of qualified Ethiopian professionals on Azmera Jobs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B]" />
            <span>Preview Vacancy</span>
          </button>
        </div>
      </div>

      {!company.verified && (
        <div className="p-4 rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-[#F59E0B] shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold text-amber-950 dark:text-amber-200 block">
                Enterprise KYC Verification Pending
              </span>
              <span className="text-amber-800 dark:text-amber-300">
                You can submit &amp; pay for vacancies now. Upload your TIN / Commercial Registration so Azmera Admin can grant your Verified Enterprise badge.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTab("company-profile")}
            className="px-3.5 py-2 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] font-bold text-xs shrink-0 cursor-pointer"
          >
            Complete KYC Profile
          </button>
        </div>
      )}

      {/* 2-Step Stepper: 1 Job details -> 2 Review & submit */}
      <div className="bg-white dark:bg-[#131D2D] p-4 sm:p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                step === 1
                  ? "bg-[#0A2540] text-white dark:bg-[#F59E0B] dark:text-[#0A2540]"
                  : "bg-emerald-600 text-white"
              }`}
            >
              {step > 1 ? <Check className="w-4 h-4" /> : "1"}
            </span>
            <div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                Job details
              </span>
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                {step === 1 ? "Current step" : "Completed"}
              </span>
            </div>
          </button>

          <div className="hidden sm:block h-px w-8 bg-slate-200 dark:bg-slate-700" />

          <button
            type="button"
            onClick={handleGoToReview}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                step === 2
                  ? "bg-[#0A2540] text-white dark:bg-[#F59E0B] dark:text-[#0A2540]"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
              }`}
            >
              2
            </span>
            <div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                Review &amp; submit
              </span>
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                {step === 2 ? "Current step" : "Verify & publish"}
              </span>
            </div>
          </button>
        </div>

        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          Fields marked <span className="text-red-500 font-bold">*</span> are required.
        </span>
      </div>

      {step === 1 && (
        <>
          {/* Mode Switcher Tabs (Feature-Based & Easy for Users) */}
          <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-0 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setPostMode("express")}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${postMode === "express"
                ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-md"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
            >
              <Zap className="w-4 h-4 text-[#F59E0B] dark:text-[#0A2540]" />
              <span>{t(lang, "expressModeLabel")}</span>
              <span className="text-[10px] bg-white/20 dark:bg-[#0A2540]/20 px-2 py-0.5 rounded-full font-bold">
                Recommended
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPostMode("advanced")}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${postMode === "advanced"
                ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-md"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
            >
              <FileText className="w-4 h-4" />
              <span>{t(lang, "advancedWordModeLabel")}</span>
            </button>
          </div>
        </>
      )}

      {/* ── EXPRESS 60-SECOND FORM (STEP 1) ── */}
      {step === 1 && postMode === "express" ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
            {/* 1-Click Popular Job Presets */}
            <div>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white block mb-2">
                {t(lang, "rolePresetsLabel")}:
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { t: "Dining Host & Server", cat: "Hospitality & Tourism", min: 18000, max: 26000 },
                  { t: "Barista", cat: "Hospitality & Tourism", min: 16000, max: 24000 },
                  { t: "Cashier & Ticketing", cat: "Customer Service & Spa", min: 15000, max: 22000 },
                  { t: "Sales & Marketing Officer", cat: "Sales & Marketing", min: 25000, max: 40000 },
                  { t: "Junior Software Developer", cat: "Software & IT", min: 35000, max: 60000 },
                  { t: "Hotel Housekeeping Specialist", cat: "Hospitality & Tourism", min: 14000, max: 20000 },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setTitle(item.t);
                      setCategory(item.cat);
                      setSalaryMin(item.min);
                      setSalaryMax(item.max);
                      showToast(`Applied preset: ${item.t}`);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:border-[#F59E0B] text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    + {item.t}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Title * & Deadline * */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-900 dark:text-white">
                    Job title <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleAiGenerateDescription}
                    disabled={isAiGenerating}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-extrabold bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 dark:hover:bg-amber-900 text-[#0A2540] dark:text-[#F59E0B] border border-amber-200 dark:border-amber-800 transition-all cursor-pointer shadow-2xs"
                  >
                    <Sparkles className={`w-3.5 h-3.5 text-[#F59E0B] ${isAiGenerating ? "animate-spin" : ""}`} />
                    <span>{isAiGenerating ? "Generating..." : "AI Draft with Gemini"}</span>
                  </button>
                </div>
                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="e.g. Dining Host, Barista, Senior Full Stack Software Engineer..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
                />
                <div className="flex items-center justify-between mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Clear, specific titles attract 2x more qualified applicants.</span>
                  <span className="font-mono font-semibold">{title.length}/100 characters</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Deadline <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Job Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                >
                  {MOCK_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Role & requirements */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0A2540] dark:text-[#F59E0B]">
                Role &amp; requirements
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Job type <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={type}
                    onChange={(e) => setType(e.target.value as JobType)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Experience level <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                  >
                    <option value="Entry Level (0-1 yrs)">Entry Level (0-1 yrs)</option>
                    <option value="Mid Level (2-4 yrs)">Mid Level (2-4 yrs)</option>
                    <option value="Senior Level (5+ yrs)">Senior Level (5+ yrs)</option>
                    <option value="Lead / Director">Lead / Director</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Working hours <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    list="working-hours-presets"
                    value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}
                    placeholder="e.g. 8:00 AM - 5:00 PM EAT"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
                  />
                  <datalist id="working-hours-presets">
                    {WORKING_HOUR_PRESETS.map((preset) => (
                      <option key={preset} value={preset} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Location
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                  >
                    {ETHIOPIAN_LOCATIONS.filter((l) => !l.includes("All Locations")).map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Workplace Model
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["On-site", "Hybrid", "Remote"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setWorkplaceType(m)}
                        className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                          workplaceType === m
                            ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] border-[#0A2540] dark:border-[#F59E0B] shadow-xs"
                            : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Salary & Openings */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Openings
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="1"
                    value={openingsCount === 0 ? "" : openingsCount}
                    onChange={(e) => setOpeningsCount(e.target.value === "" ? 0 : Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Salary Min (ETB)
                  </label>
                  <input
                    type="number"
                    step="1000"
                    placeholder="0"
                    value={salaryMin === 0 ? "" : salaryMin}
                    onChange={(e) => setSalaryMin(e.target.value === "" ? 0 : Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Salary Max (ETB)
                  </label>
                  <input
                    type="number"
                    step="1000"
                    placeholder="0"
                    value={salaryMax === 0 ? "" : salaryMax}
                    onChange={(e) => setSalaryMax(e.target.value === "" ? 0 : Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                    Salary Period
                  </label>
                  <select
                    value={salaryPeriod}
                    onChange={(e) => setSalaryPeriod(e.target.value as "monthly" | "yearly")}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Fast-Track Direct Apply Switch */}
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-2xl flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#D97706] dark:text-[#F59E0B]" /> {t(lang, "directApplyBadge")}
                </span>
                <p className="text-[11px] text-amber-900/80 dark:text-amber-300/80 mt-0.5">
                  Candidates apply directly to Azmera coordinator on Telegram ({AZMERA_TELEGRAM_HANDLE}) for rapid screening and channel syndication.
                </p>
              </div>
              <input
                type="checkbox"
                checked={isDirectApply}
                onChange={(e) => setIsDirectApply(e.target.checked)}
                className="w-5 h-5 accent-[#0A2540] cursor-pointer shrink-0"
              />
            </div>

            {/* Quick Description */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-900 dark:text-white">
                  Role &amp; requirements description <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {description.trim().length}/100 min characters
                </span>
              </div>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe daily responsibilities, shift expectations, and qualifications..."
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none resize-none"
              />
            </div>
          </div>

          {/* Bottom Actions Step 1 */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-bold text-slate-800 dark:text-white cursor-pointer"
            >
              {t(lang, "saveAsDraft")}
            </button>
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 text-xs font-bold text-slate-900 dark:text-white cursor-pointer"
            >
              {t(lang, "previewJob")}
            </button>
            <button
              type="submit"
              className="px-8 py-3.5 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-black shadow-lg shadow-[#0A2540]/20 flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.01]"
            >
              <span>Continue to Review &amp; Submit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      ) : step === 1 ? (
        /* ── ADVANCED WORD CIRCULAR FORM (STEP 1) ── */
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Basic Information */}
          <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] flex items-center justify-center text-xs font-black">
                1
              </span>
              Job Details &amp; Role Requirements
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Job title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="e.g. Senior Full Stack Engineer (Next.js & Python)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] focus:bg-white dark:focus:bg-[#131D2D] text-xs text-slate-900 dark:text-white outline-none"
                />
                <div className="text-right mt-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {title.length}/100 characters
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Deadline <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Job Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] focus:bg-white dark:focus:bg-[#131D2D] text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                >
                  {MOCK_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name} className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Job type <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={type}
                  onChange={(e) => setType(e.target.value as JobType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] focus:bg-white dark:focus:bg-[#131D2D] text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                >
                  <option value="Full-time" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Full-time</option>
                  <option value="Contract" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Contract</option>
                  <option value="Part-time" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Part-time</option>
                  <option value="Internship" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Experience level <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] focus:bg-white dark:focus:bg-[#131D2D] text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                >
                  <option value="Entry Level (0-1 yrs)" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Entry Level (0-1 yrs)</option>
                  <option value="Mid Level (2-4 yrs)" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Mid Level (2-4 yrs)</option>
                  <option value="Senior Level (5+ yrs)" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Senior Level (5+ yrs)</option>
                  <option value="Lead / Director" className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">Lead / Director</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Working hours <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  list="working-hours-presets-adv"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(e.target.value)}
                  placeholder="e.g. Full-time (8:00 AM - 5:00 PM EAT)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] text-xs text-slate-900 dark:text-white outline-none"
                />
                <datalist id="working-hours-presets-adv">
                  {WORKING_HOUR_PRESETS.map((preset) => (
                    <option key={preset} value={preset} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Workplace Model *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(["On-site", "Hybrid", "Remote"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setWorkplaceType(m)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${workplaceType === m
                        ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] border-[#0A2540] dark:border-[#F59E0B] shadow-xs"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700"
                        }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Location & Compensation */}
          <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] flex items-center justify-center text-xs font-black">
                2
              </span>
              Location & Compensation (ETB)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Location in Ethiopia *
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] focus:bg-white dark:focus:bg-[#131D2D] text-xs text-slate-900 dark:text-white outline-none cursor-pointer"
                >
                  {ETHIOPIAN_LOCATIONS.filter((l) => !l.includes("All Locations")).map(
                    (loc) => (
                      <option key={loc} value={loc} className="text-slate-900 bg-white dark:bg-[#131D2D] dark:text-white">
                        {loc}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Minimum Monthly Salary (ETB)
                </label>
                <input
                  type="number"
                  step={1000}
                  placeholder="0"
                  value={salaryMin === 0 ? "" : salaryMin}
                  onChange={(e) => setSalaryMin(e.target.value === "" ? 0 : Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] focus:bg-white dark:focus:bg-[#131D2D] text-xs text-slate-900 dark:text-white outline-none font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Maximum Monthly Salary (ETB)
                </label>
                <input
                  type="number"
                  step={1000}
                  placeholder="0"
                  value={salaryMax === 0 ? "" : salaryMax}
                  onChange={(e) => setSalaryMax(e.target.value === "" ? 0 : Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus:border-[#0A2540] dark:focus:border-[#F59E0B] focus:bg-white dark:focus:bg-[#131D2D] text-xs text-slate-900 dark:text-white outline-none font-semibold"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Job Description & Vacancy Editor */}
          <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#0A2540] dark:bg-[#F59E0B] text-[#F59E0B] dark:text-[#0A2540] flex items-center justify-center shadow-xs">
                    <FileText className="w-3.5 h-3.5" />
                  </span>
                  Job Description &amp; Vacancy Editor
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Format headings, bold/italic text, lists, and preview your vacancy notice before publishing
                </p>
              </div>

              {/* Quick Templates Strip */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Templates:
                </span>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate("tdrf")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0A2540] dark:bg-slate-800 dark:text-slate-200 text-[11px] font-bold border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>TDRF NGO</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate("skylight")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200 text-[11px] font-bold border border-amber-200 dark:border-amber-800 transition-colors cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Hospitality</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate("fintech")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EEF4FA] hover:bg-slate-200 text-[#0A2540] dark:bg-slate-800 dark:text-[#F59E0B] text-[11px] font-bold border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>FinTech</span>
                </button>
              </div>
            </div>

            <WordDocumentEditor
              description={description}
              onChangeDescription={setDescription}
              attachments={attachments}
              onChangeAttachments={setAttachments}
              flyerImage={flyerImage}
              onChangeFlyerImage={setFlyerImage}
              onApplyTemplate={handleApplyTemplate}
            />

            {/* Responsibilities list builder */}
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                Responsibilities
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Add a key responsibility..."
                  value={newResp}
                  onChange={(e) => setNewResp(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddResp();
                    }
                  }}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddResp}
                  className="px-4 py-2 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl cursor-pointer"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1.5">
                {responsibilities.map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white border border-slate-100 dark:border-slate-700/60"
                  >
                    <span className="flex-1">• {r}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setResponsibilities(responsibilities.filter((_, idx) => idx !== i))
                      }
                      aria-label="Remove responsibility"
                      className="text-slate-400 hover:text-red-500 pl-2 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Qualifications list builder */}
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                Required Qualifications
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Add a required credential or experience..."
                  value={newQual}
                  onChange={(e) => setNewQual(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddQual();
                    }
                  }}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddQual}
                  className="px-4 py-2 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl cursor-pointer"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1.5">
                {qualifications.map((q, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white border border-slate-100 dark:border-slate-700/60"
                  >
                    <span className="flex-1 flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{q}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQualifications(qualifications.filter((_, idx) => idx !== i))
                      }
                      aria-label="Remove qualification"
                      className="text-slate-400 hover:text-red-500 pl-2 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Skills tags */}
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                Required Skills Tags
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. Next.js, Python, PostgreSQL, Telebirr..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl cursor-pointer"
                >
                  Add Skill
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <span>{s}</span>
                    <button
                      type="button"
                      onClick={() => setSkills(skills.filter((sk) => sk !== s))}
                      aria-label={`Remove skill ${s}`}
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Step 1 Bottom Actions -> Continue to Review & Submit */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-white cursor-pointer transition-colors"
            >
              {t(lang, "saveAsDraft")}
            </button>
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-slate-900 dark:text-white cursor-pointer transition-colors"
            >
              {t(lang, "previewJob")}
            </button>
            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-extrabold shadow-md shadow-[#0A2540]/20 flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.01]"
            >
              <span>Continue to Review &amp; Submit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      ) : (
        /* ── STEP 2: REVIEW & SUBMIT ── */
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Step 2 of 2 • Review &amp; Submit
                </span>
                <h2 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                  {title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {company.name} • {category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer self-start"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Edit Job Details</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Deadline</span>
                <strong className="text-slate-900 dark:text-white">{formattedDeadline}</strong>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Job type</span>
                <strong className="text-slate-900 dark:text-white">{type} ({workplaceType})</strong>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Experience level</span>
                <strong className="text-slate-900 dark:text-white">{experienceLevel}</strong>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Working hours</span>
                <strong className="text-slate-900 dark:text-white">{workingHours}</strong>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Location</span>
                <strong className="text-slate-900 dark:text-white">{location}</strong>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Salary</span>
                <strong className="text-emerald-600 dark:text-emerald-400">
                  {Number(salaryMin).toLocaleString()} – {Number(salaryMax).toLocaleString()} ETB / {salaryPeriod}
                </strong>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Role &amp; requirements</span>
              <RichDocumentRenderer content={description} />
              {skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-0.5 rounded-lg bg-white dark:bg-slate-800 text-[#0A2540] dark:text-[#FBBF24] font-bold border border-slate-200 dark:border-slate-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Publication Package & Settlement Tier */}
          <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            {retainerSubscription?.active && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <strong className="text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Active Monthly Corporate Retainer ({retainerSubscription.remainingDays} days remaining)</span>
                  </strong>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    Unlimited Standard &amp; Featured postings included at <strong>0 ETB</strong> (Priority Telegram + Web Pinning unlocked).
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase self-start sm:self-center">
                  Retainer Covered
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Forward Applicants to Telegram Handle (VIP / Optional)
                </label>
                <input
                  type="text"
                  value={forwardingTelegram}
                  onChange={(e) => setForwardingTelegram(e.target.value)}
                  placeholder="e.g. @SkylightHR or +251911..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Forward Applicants to WhatsApp Number (VIP / Optional)
                </label>
                <input
                  type="text"
                  value={forwardingWhatsApp}
                  onChange={(e) => setForwardingWhatsApp(e.target.value)}
                  placeholder="e.g. +251911234567"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] flex items-center justify-center text-xs font-black">
                  <Star className="w-3.5 h-3.5" />
                </span>
                Choose Publication Package &amp; Settlement
              </h2>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                <span>Pay via:</span>
                <span className="text-[#00843D] bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded">Telebirr</span>
                <span className="text-[#0A2540] dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">CBE Bank</span>
                <span className="text-[#00B04F] bg-green-50 dark:bg-green-950/60 px-1.5 py-0.5 rounded">M-Pesa</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <button
                type="button"
                aria-pressed={selectedPackage === "standard"}
                onClick={() => setSelectedPackage("standard")}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer relative ${selectedPackage === "standard"
                  ? "border-[#0A2540] dark:border-[#F59E0B] bg-slate-50/80 dark:bg-slate-800/80 ring-2 ring-[#0A2540]/20 dark:ring-[#F59E0B]/20"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Basic</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">
                    {(siteCms.pricingPlans.find((p) => p.sku === "job_post_standard")?.priceEtb ?? 500).toLocaleString()} ETB
                  </span>
                </div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                  {siteCms.pricingPlans.find((p) => p.sku === "job_post_standard")?.title || "Standard Vacancy"}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {siteCms.pricingPlans.find((p) => p.sku === "job_post_standard")?.description ||
                    "Live for 30 days on portal with applicant resume tracking."}
                </p>
              </button>

              <button
                type="button"
                aria-pressed={selectedPackage === "featured"}
                onClick={() => setSelectedPackage("featured")}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer relative ${selectedPackage === "featured"
                  ? "border-amber-500 bg-amber-50/40 dark:bg-amber-950/30 ring-2 ring-amber-500/30"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
              >
                <div className="absolute -top-2.5 right-4 px-2 py-0.5 bg-[#F59E0B] text-[#0A2540] text-[9px] font-black rounded-full uppercase">
                  Most Popular
                </div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Recommended</span>
                  <span className="text-sm font-black text-amber-600 dark:text-amber-400">
                    {(siteCms.pricingPlans.find((p) => p.sku === "job_post_featured")?.priceEtb ?? 1500).toLocaleString()} ETB
                  </span>
                </div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                  {siteCms.pricingPlans.find((p) => p.sku === "job_post_featured")?.title || "Featured + 48h Match"}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {siteCms.pricingPlans.find((p) => p.sku === "job_post_featured")?.description ||
                    "Pinned gold badge + Telegram alert + fast 48h screening."}
                </p>
              </button>

              <button
                type="button"
                aria-pressed={selectedPackage === "vip_broadcast"}
                onClick={() => setSelectedPackage("vip_broadcast")}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer relative ${selectedPackage === "vip_broadcast"
                  ? "border-[#0A2540] dark:border-[#F59E0B] bg-[#0A2540]/5 dark:bg-[#F59E0B]/10 ring-2 ring-[#0A2540]/20 dark:ring-[#F59E0B]/30"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0A2540] dark:text-[#F59E0B]">Omnichannel VIP</span>
                  <span className="text-sm font-black text-[#0A2540] dark:text-[#F59E0B]">
                    {(siteCms.pricingPlans.find((p) => p.sku === "social_broadcast_vip")?.priceEtb ?? 2500).toLocaleString()} ETB
                  </span>
                </div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">
                  {siteCms.pricingPlans.find((p) => p.sku === "social_broadcast_vip")?.title || "VIP Mega Broadcast"}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {siteCms.pricingPlans.find((p) => p.sku === "social_broadcast_vip")?.description ||
                    `Telegram ${AZMERA_TELEGRAM_HANDLE} broadcast + FB syndication + priority screening.`}
                </p>
              </button>
            </div>
          </div>

          {/* Step 2 Bottom Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Job details</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-bold text-slate-800 dark:text-white cursor-pointer"
              >
                {t(lang, "saveAsDraft")}
              </button>
              <button
                type="submit"
                className="px-8 py-3.5 rounded-xl bg-[#0A2540] hover:bg-[#071A2E] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-black shadow-md shadow-[#0A2540]/20 flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.01]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{editingJob ? t(lang, "updateVacancy") : t(lang, "publishJob")}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Preview Modal */}
      {isPreviewOpen && (
        <ModalPortal>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-job-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#0A2540] dark:text-[#FBBF24] uppercase tracking-wider">
                  Live Preview
                </span>
                <h3 id="preview-job-title" className="font-extrabold text-base text-slate-900 dark:text-white">
                  {title || "Job Title Preview"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{company.name} • {location}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                aria-label={t(lang, "closeModal")}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-amber-950 dark:text-amber-200 font-bold">
                Salary: {Number(salaryMin).toLocaleString()} -{" "}
                {Number(salaryMax).toLocaleString()} ETB / {salaryPeriod}
              </span>
              <span className="text-[#0A2540] dark:text-sky-300 font-semibold">
                {type} • {experienceLevel} • {workingHours} • Deadline: {formattedDeadline}
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-900 dark:text-white">
              <h4 className="font-bold">Description:</h4>
              <RichDocumentRenderer content={description || "No description provided yet."} />
            </div>

            <div className="space-y-2 text-xs text-slate-900 dark:text-white">
              <h4 className="font-bold">Responsibilities:</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                {responsibilities.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 text-xs text-slate-900 dark:text-white">
              <h4 className="font-bold">Required Skills:</h4>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0A2540] dark:text-[#FBBF24] font-bold border border-slate-200 dark:border-slate-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="px-5 py-2.5 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
        </ModalPortal>
      )}
    </div>
  );
}
