"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import {
  Job,
  Candidate,
  Application,
  Interview,
  Company,
  NotificationItem,
  UserRole,
  ApplicationStatus,
  PaymentTransaction,
  PaymentModalOptions,
  RetainerSubscription,
  UserSession,
  Conversation,
  SiteCmsConfig,
} from "@/types";
import { DEFAULT_SITE_CMS } from "@/lib/cms-defaults";
import {
  MOCK_JOBS,
  MOCK_COMPANIES,
  MOCK_CANDIDATES,
  MOCK_APPLICATIONS,
  MOCK_INTERVIEWS,
  MOCK_NOTIFICATIONS,
  MOCK_TRANSACTIONS,
} from "@/data/mockData";
import PaymentModal from "@/components/payment/PaymentModal";
import { LangCode } from "@/lib/i18n";
import { getApiErrorMessage } from "@/lib/validation";
import { apiFetchRaw, setAuthToken } from "@/lib/api";
import { uploadFileToAzmera } from "@/lib/uploads";
import { AZMERA_TELEGRAM_HANDLE } from "@/lib/constants";

export type Theme = "light" | "dark";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await apiFetchRaw(path, init);
    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { error: text || `Request failed (${res.status})` };
    }
    if (!res.ok) {
      if (data && typeof data === "object") {
        return { ...(data as Record<string, unknown>), ok: false } as T;
      }
      return { ok: false, error: `Request failed (${res.status})` } as T;
    }
    return data as T;
  } catch {
    return null;
  }
}

interface AppContextType {
  // ── Identity, Authentication & Session ──
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentUser: UserSession | null;
  authenticateCredentials: (
    identifier: string,
    password: string,
    role?: "admin" | "employer" | "seeker"
  ) => Promise<{ ok: boolean; error?: string }>;
  registerUserAccount: (payload: {
    role: "seeker" | "employer";
    name: string;
    companyName?: string;
    title?: string;
    email: string;
    phone?: string;
    location?: string;
    password: string;
    otpCode?: string;
    onboardingCvFile?: File | null;
  }) => Promise<{ ok: boolean; error?: string }>;
  authenticateWithGoogle: (
    credential: string,
    options?: {
      role?: "seeker" | "employer" | "admin";
      companyName?: string;
      location?: string;
    }
  ) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  tab: string;
  setTab: (tab: string) => void;
  // ── Theme ──
  theme: Theme;
  toggleTheme: () => void;
  // ── Language ──
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  // ── Profiles & Companies ──
  seeker: Candidate;
  setSeeker: React.Dispatch<React.SetStateAction<Candidate>>;
  company: Company;
  setCompany: React.Dispatch<React.SetStateAction<Company>>;
  companies: Company[];
  toggleCompanyVerified: (companyId: string) => void;
  // ── Jobs ──
  jobs: Job[];
  selectedJob: Job | null;
  selectJob: (jobId: string | null) => void;
  editingJob: Job | null;
  setEditingJob: (job: Job | null) => void;
  toggleSaveJob: (jobId: string) => void;
  savedJobIds: string[];
  isJobSaved: (jobId: string) => boolean;
  postNewJob: (job: Omit<Job, "id" | "postedDate" | "applicantCount"> & { paymentTxRef?: string; useRetainer?: boolean }) => void;
  updateJob: (jobId: string, updates: Partial<Job> & { paymentTxRef?: string }) => void;
  closeJob: (jobId: string) => void;
  deleteJob: (jobId: string) => void;
  toggleJobApproval: (jobId: string) => void;
  // ── Applications ──
  applications: Application[];
  applyToJob: (
    jobId: string,
    coverLetter: string,
    cvFileName: string,
    screeningAnswers?: Record<string, string>,
    cvUrl?: string
  ) => Promise<boolean>;
  withdrawApplication: (appId: string) => void;
  updateApplicationStatus: (appId: string, newStatus: ApplicationStatus, notes?: string, rating?: number) => void;
  hasApplied: (jobId: string) => boolean;
  // ── Candidates ──
  candidates: Candidate[];
  selectedCandidate: Candidate | null;
  selectCandidate: (candidateId: string | null) => void;
  // ── Interviews ──
  interviews: Interview[];
  scheduleInterview: (interview: Omit<Interview, "id">) => void;
  respondToInterview: (
    interviewId: string,
    status: "Confirmed" | "Reschedule Requested" | "Completed" | "Cancelled"
  ) => void;
  updateInterview: (
    interviewId: string,
    updates: {
      status?: "Confirmed" | "Reschedule Requested" | "Completed" | "Cancelled";
      locationOrLink?: string;
    }
  ) => Promise<boolean>;
  // ── Job Alerts ──
  jobAlertPrefs: {
    enabled: boolean;
    channels: { platform: boolean; email: boolean; telegram: boolean; sms: boolean };
    keyword: string;
  };
  setJobAlertPrefs: React.Dispatch<
    React.SetStateAction<{
      enabled: boolean;
      channels: { platform: boolean; email: boolean; telegram: boolean; sms: boolean };
      keyword: string;
    }>
  >;
  // ── Notifications ──
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadCount: number;
  // ── Search State ──
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  fastTrackOnly: boolean;
  setFastTrackOnly: (val: boolean) => void;
  // ── Toast ──
  toastMessage: string | null;
  toastType: "success" | "error" | "info";
  showToast: (msg: string, type?: "success" | "error" | "info") => void;
  // ── Payments & Monetization (Telebirr, CBE, M-Pesa) ──
  transactions: PaymentTransaction[];
  retainerSubscription: RetainerSubscription | null;
  addTransaction: (tx: PaymentTransaction, options?: { alreadyPersisted?: boolean }) => void;
  openPaymentModal: (options: PaymentModalOptions) => void;
  closePaymentModal: () => void;
  // ── Messaging Thread Launcher ──
  pendingConversation: Conversation | null;
  clearPendingConversation: () => void;
  openConversationWith: (opts: {
    seekerId?: string;
    companyId?: string;
    participantName: string;
    participantAvatar?: string;
    jobTitle?: string;
  }) => Promise<void>;
  // ── Site CMS Configuration ──
  siteCms: SiteCmsConfig;
  updateSiteCms: (next: Partial<SiteCmsConfig> | SiteCmsConfig) => Promise<boolean>;
  resetSiteCms: () => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>("guest");
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [tab, setTabState] = useState<string>("landing");
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLangState] = useState<LangCode>("en");

  const setLang = useCallback((newLang: LangCode) => {
    setLangState(newLang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = newLang;
    }
    try {
      localStorage.setItem("azm_lang", newLang);
    } catch {
      // ignore storage errors
    }
  }, []);

  const emptySeekerState: Candidate = {
    id: "",
    name: "",
    avatar: "",
    title: "",
    location: "",
    email: "",
    phone: "",
    bio: "",
    experienceYears: 0,
    education: [],
    workHistory: [],
    skills: [],
    languages: [],
    cvFileName: "",
    cvFileSize: "",
    cvList: [],
    preferences: {
      desiredRole: "",
      minSalary: 0,
      preferredLocation: "",
    },
    profileCompletion: 0,
  };

  const [seeker, setSeekerState] = useState<Candidate>(emptySeekerState);
  const seekerRef = useRef<Candidate>(seeker);
  const [companies, setCompanies] = useState<Company[]>(MOCK_COMPANIES);
  const [company, setCompanyState] = useState<Company>(MOCK_COMPANIES[1] || MOCK_COMPANIES[0]);
  const companyRef = useRef<Company>(company);

  useEffect(() => {
    seekerRef.current = seeker;
    companyRef.current = company;
  }, [seeker, company]);

  const [jobs, setJobs] = useState<Job[]>(() =>
    MOCK_JOBS.map((j, idx) => ({ ...j, approved: idx < 5 }))
  );
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);

  const [applications, setApplications] = useState<Application[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>(MOCK_CANDIDATES);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);

  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [jobAlertPrefs, setJobAlertPrefsState] = useState({
    enabled: true,
    channels: { platform: true, email: true, telegram: true, sms: false },
    keyword: "",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Locations (Ethiopia)");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [fastTrackOnly, setFastTrackOnly] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<"success" | "error" | "info">("success");

  // ── Payments & Monetization State ──
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [retainerState, setRetainerState] = useState<RetainerSubscription | null>(null);
  const [paymentModalOptions, setPaymentModalOptions] = useState<PaymentModalOptions | null>(null);
  const [pendingConversation, setPendingConversation] = useState<Conversation | null>(null);
  const [siteCms, setSiteCms] = useState<SiteCmsConfig>(DEFAULT_SITE_CMS);

  const clearPendingConversation = useCallback(() => {
    setPendingConversation(null);
  }, []);

  const openPaymentModal = useCallback(
    (options: PaymentModalOptions) => {
      if (role === "guest") {
        setToastMessage("Please sign in with an Employer account to proceed to Chapa checkout.");
        setToastType("info");
        setTimeout(() => setToastMessage((curr) => (curr === "Please sign in with an Employer account to proceed to Chapa checkout." ? null : curr)), 3500);
        setTabState("signin");
        try {
          localStorage.setItem("azm_tab", "signin");
        } catch {
          // ignore
        }
        return;
      }
      const employerOnlyPurposes = new Set([
        "job_post_standard",
        "job_post_featured",
        "social_broadcast",
        "talent_unlock",
        "employer_subscription",
      ]);
      if (role === "seeker" && employerOnlyPurposes.has(options.purpose)) {
        const msg = "Employer account required to purchase job posting or corporate packages.";
        setToastMessage(msg);
        setToastType("info");
        setTimeout(() => setToastMessage((curr) => (curr === msg ? null : curr)), 3500);
        return;
      }
      setPaymentModalOptions(options);
    },
    [role]
  );

  const closePaymentModal = useCallback(() => {
    setPaymentModalOptions(null);
  }, []);

  const showToast = useCallback((msg: string, type: "success" | "error" | "info" = "success") => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage((curr) => (curr === msg ? null : curr)), 3500);
  }, []);

  const syncMutation = useCallback(
    async <T extends { ok?: boolean }>(
      path: string,
      init: RequestInit,
      fallbackError: string,
      rollback?: () => void
    ): Promise<T | null> => {
      const res = await apiFetch<T>(path, init);
      if (!res || res.ok === false) {
        rollback?.();
        showToast(getApiErrorMessage(res, fallbackError), "error");
        return null;
      }
      return res;
    },
    [showToast]
  );

  const setSeeker: React.Dispatch<React.SetStateAction<Candidate>> = useCallback((updater) => {
    const prev = seekerRef.current;
    const next = typeof updater === "function" ? updater(prev) : updater;
    seekerRef.current = next;
    setSeekerState(next);
    setCandidates((list) => list.map((c) => (c.id === next.id ? next : c)));
    setCurrentUser((curr) =>
      curr && curr.id === next.id
        ? {
            ...curr,
            name: next.name,
            phone: next.phone,
            title: next.title,
            avatar: next.avatar,
          }
        : curr
    );
    void (async () => {
      const res = await syncMutation<{ ok?: boolean; candidate?: Candidate }>(
        "/api/profile",
        {
          method: "PATCH",
          body: JSON.stringify({ id: next.id, updates: next }),
        },
        "Could not save profile changes. Please verify your session.",
        () => {
          seekerRef.current = prev;
          setSeekerState(prev);
          setCandidates((list) => list.map((c) => (c.id === prev.id ? prev : c)));
        }
      );
      if (res?.ok && res.candidate) {
        seekerRef.current = res.candidate;
        setSeekerState(res.candidate);
        setCandidates((list) => list.map((c) => (c.id === res.candidate!.id ? res.candidate! : c)));
      }
    })();
  }, [syncMutation]);

  const setCompany: React.Dispatch<React.SetStateAction<Company>> = useCallback((updater) => {
    const prev = companyRef.current;
    const next = typeof updater === "function" ? updater(prev) : updater;
    companyRef.current = next;
    setCompanyState(next);
    setCompanies((list) => list.map((c) => (c.id === next.id ? next : c)));
    setJobs((list) =>
      list.map((j) =>
        j.companyId === next.id
          ? { ...j, companyName: next.name, companyLogo: next.logo, verified: next.verified }
          : j
      )
    );
    setCurrentUser((curr) =>
      curr && curr.companyId === next.id
        ? { ...curr, companyName: next.name, companyLogo: next.logo }
        : curr
    );
    void (async () => {
      const res = await syncMutation<{ ok?: boolean; company?: Company }>(
        "/api/companies",
        {
          method: "PATCH",
          body: JSON.stringify({ id: next.id, updates: next }),
        },
        "Could not save company changes.",
        () => {
          companyRef.current = prev;
          setCompanyState(prev);
          setCompanies((list) => list.map((c) => (c.id === prev.id ? prev : c)));
        }
      );
      if (res?.ok && res.company) {
        companyRef.current = res.company;
        setCompanyState(res.company);
        setCompanies((list) => list.map((c) => (c.id === res.company!.id ? res.company! : c)));
      }
    })();
  }, [syncMutation]);

  const setJobAlertPrefs: typeof setJobAlertPrefsState = useCallback((updater) => {
    setJobAlertPrefsState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      void syncMutation(
        "/api/job-alerts",
        {
          method: "PUT",
          body: JSON.stringify(next),
        },
        "Sign in to save job alert preferences.",
        () => setJobAlertPrefsState(prev)
      );
      return next;
    });
  }, [syncMutation]);

  const applySessionState = useCallback(
    (session: UserSession, availableCompanies: Company[] = MOCK_COMPANIES) => {
      setCurrentUser(session);
      setRoleState(session.role);
      if (session.role === "employer" && session.companyId) {
        const foundCo = availableCompanies.find((c) => c.id === session.companyId);
        if (foundCo) setCompanyState(foundCo);
      }
      const targetTab =
        session.role === "admin"
          ? "admin-dashboard"
          : session.role === "employer"
          ? "employer-dashboard"
          : "dashboard";
      setTabState(targetTab);
      try {
        localStorage.setItem("azm_session", JSON.stringify(session));
        localStorage.setItem("azm_role", session.role);
        localStorage.setItem("azm_tab", targetTab);
      } catch {
        // ignore storage errors
      }
    },
    []
  );

  const authEpochRef = useRef(0);
  const didHydrateRef = useRef(false);

  const refreshBootstrap = useCallback(async () => {
    const data = await apiFetch<{
      user: UserSession | null;
      jobs: Job[];
      companies: Company[];
      candidates: Candidate[];
      seeker: Candidate | null;
      applications: Application[];
      interviews: Interview[];
      notifications: NotificationItem[];
      transactions: PaymentTransaction[];
      savedJobIds: string[];
      retainerSubscription?: RetainerSubscription | null;
      siteCms?: SiteCmsConfig;
    }>("/api/bootstrap");

    if (!data) return null;
    if (data.siteCms) setSiteCms(data.siteCms);
    if (Array.isArray(data.jobs)) setJobs(data.jobs);
    if (data.retainerSubscription !== undefined) {
      setRetainerState(data.retainerSubscription);
    }
    if (Array.isArray(data.companies)) {
      setCompanies(data.companies);
      const coMatch = data.user?.companyId
        ? data.companies.find((c) => c.id === data.user?.companyId)
        : data.companies[1] || data.companies[0];
      if (coMatch) setCompanyState(coMatch);
    }
    if (Array.isArray(data.candidates)) setCandidates(data.candidates);
    if (data.seeker) {
      setSeekerState(data.seeker);
    } else if (!data.user || data.user.role !== "seeker") {
      setSeekerState(emptySeekerState);
    }
    if (Array.isArray(data.applications)) {
      setApplications(data.applications);
    } else if (!data.user) {
      setApplications([]);
    }
    if (Array.isArray(data.interviews)) {
      setInterviews(data.interviews);
    } else if (!data.user) {
      setInterviews([]);
    }
    if (Array.isArray(data.notifications)) {
      setNotifications(data.notifications);
    } else if (!data.user) {
      setNotifications([]);
    }
    if (Array.isArray(data.transactions)) {
      setTransactions(data.transactions);
    } else if (!data.user) {
      setTransactions([]);
    }
    if (Array.isArray(data.savedJobIds)) {
      setSavedJobIds(data.savedJobIds);
    } else if (!data.user) {
      setSavedJobIds([]);
    }
    if (data.user) {
      const alertRes = await apiFetch<{
        ok?: boolean;
        prefs?: {
          enabled: boolean;
          channels: { platform: boolean; email: boolean; telegram: boolean; sms: boolean };
          keyword: string;
        };
      }>("/api/job-alerts");
      if (alertRes?.ok && alertRes.prefs) {
        setJobAlertPrefsState(alertRes.prefs);
      }
    }
    return data;
  }, []);

  // ── Theme, Language & Backend Database Hydration ──
  useEffect(() => {
    if (didHydrateRef.current) return;
    didHydrateRef.current = true;
    const startEpoch = authEpochRef.current;

    const saved = localStorage.getItem("azm-theme") as Theme | null;
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    let restoredFromLocal = false;
    // Hydrate local preferences & persisted state from NestJS Backend asynchronously
    void (async () => {
      if (saved === "dark") {
        setTheme("dark");
      } else {
        setTheme("light");
      }
      const savedLang = localStorage.getItem("azm_lang") as LangCode | null;
      if (savedLang && ["en", "am", "om", "ti"].includes(savedLang)) {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }

      try {
        const savedSession = localStorage.getItem("azm_session");
        if (savedSession) {
          const parsed = JSON.parse(savedSession) as UserSession;
          if (parsed && (parsed.role === "admin" || parsed.role === "employer" || parsed.role === "seeker")) {
            setCurrentUser(parsed);
            setRoleState(parsed.role);
            restoredFromLocal = true;
            const savedTab = localStorage.getItem("azm_tab");
            if (savedTab && savedTab !== "landing") {
              setTabState(savedTab);
            } else {
              setTabState(
                parsed.role === "admin"
                  ? "admin-dashboard"
                  : parsed.role === "employer"
                  ? "employer-dashboard"
                  : "dashboard"
              );
            }
          }
        }
      } catch {
        // ignore restore errors
      }

      const data = await refreshBootstrap();
      if (!data || authEpochRef.current !== startEpoch) return;

      if (data.user && !restoredFromLocal) {
        applySessionState(data.user, data.companies);
      } else if (data.user) {
        setCurrentUser(data.user);
        setRoleState(data.user.role);
      } else if (restoredFromLocal) {
        // Server session cookie expired; clear stale client session
        setCurrentUser(null);
        setRoleState("guest");
        setTabState("landing");
        localStorage.removeItem("azm_session");
        localStorage.removeItem("azm_role");
      }

      // Universal Chapa redirect-back verifier (?payment_ref=AZM-...)
      try {
        const params = new URLSearchParams(window.location.search);
        const paymentRef = params.get("payment_ref");
        if (paymentRef && data.user) {
          const verifyRes = await apiFetch<{
            ok?: boolean;
            transaction?: PaymentTransaction;
            error?: string;
          }>("/api/payments/verify", {
            method: "POST",
            body: JSON.stringify({ txRef: paymentRef }),
          });
          if (verifyRes?.ok && verifyRes.transaction) {
            setTransactions((prev) => [
              verifyRes.transaction!,
              ...prev.filter((item) => item.id !== verifyRes.transaction!.id),
            ]);
            try {
              const pendingRaw = localStorage.getItem("azm_pending_job_post");
              if (pendingRaw) {
                const pending = JSON.parse(pendingRaw) as {
                  txRef?: string;
                  jobData?: Omit<Job, "id" | "postedDate" | "applicantCount">;
                };
                if (pending?.jobData && (!pending.txRef || pending.txRef === paymentRef)) {
                  await apiFetch<{ ok?: boolean; job?: Job }>("/api/jobs", {
                    method: "POST",
                    body: JSON.stringify({ ...pending.jobData, paymentTxRef: paymentRef }),
                  });
                  setTabState("manage-jobs");
                  localStorage.setItem("azm_tab", "manage-jobs");
                }
                localStorage.removeItem("azm_pending_job_post");
              }
            } catch {
              localStorage.removeItem("azm_pending_job_post");
            }
            await refreshBootstrap();
            showToast(`Chapa payment verified (${verifyRes.transaction.amount} ETB)!`, "success");
          } else if (verifyRes?.error) {
            showToast(verifyRes.error, "error");
          }
          params.delete("payment_ref");
          const cleanSearch = params.toString();
          window.history.replaceState(
            {},
            "",
            `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ""}`
          );
        } else {
          const deepJobId = params.get("job");
          if (deepJobId) {
            setSelectedJobId(deepJobId);
            setTabState("job-details");
          }
        }
      } catch {
        // ignore URL verification errors
      }
    })();
  }, [applySessionState, refreshBootstrap, showToast]);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const jobParam = params.get("job");
      if (jobParam) {
        setSelectedJobId(jobParam);
        setTabState("job-details");
      } else {
        setTabState((prev) =>
          prev === "job-details" ? (role === "guest" ? "landing" : "search") : prev
        );
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [role]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("azm-theme", next);
      return next;
    });
  }, []);

  const addTransaction = useCallback(
    (tx: PaymentTransaction, options?: { alreadyPersisted?: boolean }) => {
      setTransactions((prev) => [tx, ...prev.filter((item) => item.id !== tx.id)]);
      if (tx.purpose === "employer_subscription" && tx.status === "Completed") {
        const startedAt = tx.metadata?.startedAt || new Date().toISOString();
        const expiresAt = tx.metadata?.expiresAt || new Date(Date.now() + 30 * 86400 * 1000).toISOString();
        setRetainerState({
          active: true,
          planName: "Monthly Hotel & Corporate Retainer",
          startedAt,
          expiresAt,
          remainingDays: 30,
          invoiceNumber: tx.invoiceNumber,
          txRef: tx.referenceNumber,
          specialistName: "Selamawit Tadesse (Senior Azmera Talent Specialist)",
        });
      }
      if (tx.status === "Completed") {
        const isSeekerPremium =
          tx.purpose === "seeker_premium" ||
          tx.sku === "seeker_premium" ||
          tx.purpose === "seeker_profile_boost" ||
          tx.sku === "seeker_profile_boost";
        const isSeekerCvCredit =
          tx.purpose === "seeker_cv_update" ||
          tx.sku === "seeker_cv_update" ||
          tx.purpose === "seeker_cv_review" ||
          tx.sku === "seeker_cv_review";
        if (isSeekerPremium || isSeekerCvCredit) {
          setSeekerState((prev) => {
            const updated: Candidate = {
              ...prev,
              ...(isSeekerPremium
                ? {
                    isPremium: true,
                    premiumPlan: tx.purposeLabel || "Azmera Premium Seeker (30 Days)",
                    premiumExpiresAt: new Date(Date.now() + 30 * 86400 * 1000).toISOString(),
                  }
                : {}),
              ...(isSeekerCvCredit
                ? { cvChangeCredits: (prev.cvChangeCredits || 0) + 1 }
                : {}),
            };
            seekerRef.current = updated;
            return updated;
          });
          if (isSeekerPremium) {
            setJobAlertPrefsState((prev) => ({
              ...prev,
              enabled: true,
              channels: { ...prev.channels, sms: true },
            }));
          }
        }
      }
      if (tx.metadata?.jobId) {
        setJobs((prev) =>
          prev.map((j) =>
            j.id === tx.metadata?.jobId
              ? {
                  ...j,
                  paymentStatus: "paid",
                  approved: role === "admin" ? true : j.approved,
                  featured: tx.purpose === "job_post_featured" || tx.purpose === "social_broadcast",
                }
              : j
          )
        );
      }
      if (options?.alreadyPersisted) return;
      void (async () => {
        await apiFetch<{ ok?: boolean; transaction?: PaymentTransaction }>("/api/payments", {
          method: "POST",
          body: JSON.stringify(tx),
        });
      })();
    },
    [role]
  );

  const resetUserScopedState = useCallback(() => {
    setSeekerState(emptySeekerState);
    setRetainerState(null);
    setSelectedJobId(null);
    setSelectedCandidateId(null);
    setEditingJob(null);
    setPendingConversation(null);
    setPaymentModalOptions(null);
    setApplications([]);
    setInterviews([]);
    setNotifications([]);
    setTransactions([]);
    setSavedJobIds([]);
    setJobAlertPrefsState({
      enabled: true,
      channels: { platform: true, email: true, telegram: true, sms: false },
      keyword: "",
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const authenticateCredentials = useCallback(
    async (identifier: string, password: string, targetRole?: "admin" | "employer" | "seeker") => {
      const res = await apiFetch<{ ok?: boolean; user?: UserSession; token?: string; error?: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ mode: "credentials", identifier, password, role: targetRole }),
      });
      if (res?.ok && res.user) {
        authEpochRef.current += 1;
        if (res.token) setAuthToken(res.token);
        resetUserScopedState();
        const boot = await refreshBootstrap();
        applySessionState(res.user, boot?.companies || companies);
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        showToast(`Signed in as ${res.user.name}`, "success");
        return { ok: true };
      }
      const errMsg = res?.error || "Invalid credentials.";
      showToast(errMsg, "error");
      return { ok: false, error: errMsg };
    },
    [applySessionState, companies, refreshBootstrap, resetUserScopedState, showToast]
  );

  const registerUserAccount = useCallback(
    async (payload: {
      role: "seeker" | "employer";
      name: string;
      companyName?: string;
      title?: string;
      email: string;
      phone?: string;
      location?: string;
      password: string;
      otpCode?: string;
      onboardingCvFile?: File | null;
    }) => {
      const { onboardingCvFile, ...registerBody } = payload;
      const res = await apiFetch<{ ok?: boolean; user?: UserSession; token?: string; error?: string }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(registerBody),
      });
      if (res?.ok && res.user) {
        authEpochRef.current += 1;
        if (res.token) setAuthToken(res.token);
        let cvNote = "";
        if (payload.role === "seeker" && onboardingCvFile) {
          const uploaded = await uploadFileToAzmera(onboardingCvFile);
          if (uploaded.ok) {
            await apiFetch("/api/profile", {
              method: "PATCH",
              body: JSON.stringify({
                id: res.user.id,
                updates: {
                  cvFileName: uploaded.file.originalName,
                  cvFileSize: uploaded.file.sizeLabel,
                  cvList: [
                    {
                      id: `cv-${Date.now()}`,
                      name: uploaded.file.originalName,
                      size: uploaded.file.sizeLabel,
                      updatedAt: "Just now",
                      url: uploaded.file.url,
                    },
                  ],
                  profileCompletion: 45,
                },
              }),
            });
            cvNote = ` & CV (${uploaded.file.originalName}) saved`;
          } else {
            cvNote = " — upload your CV anytime in My Profile";
          }
        }
        resetUserScopedState();
        const boot = await refreshBootstrap();
        applySessionState(res.user, boot?.companies || companies);
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        showToast(`Account created! Welcome, ${res.user.name}${cvNote}`, "success");
        return { ok: true };
      }
      const errMsg = res?.error || "Registration failed.";
      showToast(errMsg, "error");
      return { ok: false, error: errMsg };
    },
    [applySessionState, companies, refreshBootstrap, resetUserScopedState, showToast]
  );

  const authenticateWithGoogle = useCallback(
    async (
      credential: string,
      options?: {
        role?: "seeker" | "employer" | "admin";
        companyName?: string;
        location?: string;
      }
    ) => {
      const res = await apiFetch<{
        ok?: boolean;
        user?: UserSession;
        token?: string;
        isNewUser?: boolean;
        error?: string;
      }>("/api/auth/google", {
        method: "POST",
        body: JSON.stringify({
          credential,
          role: options?.role,
          companyName: options?.companyName?.trim() || undefined,
          location: options?.location || undefined,
        }),
      });
      if (res?.ok && res.user) {
        authEpochRef.current += 1;
        if (res.token) setAuthToken(res.token);
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem("azm_register_role");
        }
        resetUserScopedState();
        const boot = await refreshBootstrap();
        applySessionState(res.user, boot?.companies || companies);
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        showToast(
          res.isNewUser
            ? `Account created! Welcome, ${res.user.name}`
            : `Signed in with Google as ${res.user.name}`,
          "success"
        );
        return { ok: true };
      }
      const errMsg = res?.error || "Google Sign-In failed.";
      showToast(errMsg, "error");
      return { ok: false, error: errMsg };
    },
    [applySessionState, companies, refreshBootstrap, resetUserScopedState, showToast]
  );

  const logout = useCallback(() => {
    const logoutEpoch = ++authEpochRef.current;
    setCurrentUser(null);
    setRoleState("guest");
    setTabState("landing");
    setCompanyState(MOCK_COMPANIES[1] || MOCK_COMPANIES[0]);
    resetUserScopedState();
    setAuthToken(null);
    try {
      localStorage.removeItem("azm_session");
      localStorage.removeItem("azm_role");
      localStorage.setItem("azm_tab", "landing");
    } catch {
      // ignore storage errors
    }
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (url.searchParams.has("job")) {
        url.searchParams.delete("job");
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    void (async () => {
      await apiFetch("/api/auth/logout", { method: "POST" });
      if (authEpochRef.current === logoutEpoch) {
        await refreshBootstrap();
      }
    })();
    showToast("Signed out. Switched to Public Visitor mode.", "info");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshBootstrap, resetUserScopedState, showToast]);

  const setTab = useCallback((newTab: string) => {
    setTabState(newTab);
    if (newTab !== "applicants" && newTab !== "talent-sourcing") {
      setSelectedCandidateId(null);
    }
    try {
      localStorage.setItem("azm_tab", newTab);
    } catch {
      // ignore iOS private mode / storage quota errors
    }
    if (typeof window !== "undefined" && newTab !== "job-details") {
      const url = new URL(window.location.href);
      if (url.searchParams.has("job")) {
        url.searchParams.delete("job");
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const setRole = useCallback(
    (newRole: UserRole) => {
      if (newRole === "guest") {
        logout();
      } else {
        setTab("signin");
      }
    },
    [logout, setTab]
  );

  // ── Jobs ──
  const selectJob = (jobId: string | null) => {
    setSelectedJobId(jobId);
    if (jobId) {
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("job", jobId);
        window.history.pushState({ tab: "job-details", jobId }, "", `${url.pathname}${url.search}`);
      }
      setTabState("job-details");
      try {
        localStorage.setItem("azm_tab", "job-details");
      } catch {
        // ignore storage errors
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const toggleSaveJob = (jobId: string) => {
    if (role === "guest") {
      showToast("Please sign in or create an account to save jobs.", "info");
      return;
    }
    const prevIds = savedJobIds;
    const exists = prevIds.includes(jobId);
    setSavedJobIds(exists ? prevIds.filter((id) => id !== jobId) : [...prevIds, jobId]);
    void (async () => {
      const res = await syncMutation<{ ok?: boolean }>(
        "/api/saved-jobs",
        {
          method: "POST",
          body: JSON.stringify({ jobId, userId: seeker.id }),
        },
        "Sign in to save jobs to your account.",
        () => setSavedJobIds(prevIds)
      );
      if (res?.ok) {
        showToast(exists ? "Removed from saved jobs" : "Job bookmarked!", "success");
      }
    })();
  };

  const isJobSaved = (jobId: string) => savedJobIds.includes(jobId);

  const hasApplied = (jobId: string) =>
    applications.some((app) => app.jobId === jobId && app.candidateId === seeker.id);

  const applyToJob = async (
    jobId: string,
    coverLetter: string,
    cvFileName: string,
    screeningAnswers?: Record<string, string>,
    cvUrl?: string
  ): Promise<boolean> => {
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return false;
    if (hasApplied(jobId)) {
      showToast("Already applied for this position.", "info");
      return false;
    }

    const tempId = `app-${Date.now()}`;
    const newApp: Application = {
      id: tempId,
      jobId: job.id,
      candidateId: seeker.id,
      candidateName: seeker.name,
      candidateAvatar: seeker.avatar,
      candidateTitle: seeker.title,
      jobTitle: job.title,
      companyName: job.companyName,
      companyLogo: job.companyLogo,
      location: job.location,
      appliedDate: "Today",
      status: "Submitted",
      statusNotes: "Your application was submitted and sent to HR.",
      coverLetter,
      cvFileName: cvFileName || seeker.cvFileName,
      cvUrl,
      screeningAnswers,
    };

    setApplications((prev) => [newApp, ...prev]);
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, applicantCount: j.applicantCount + 1 } : j)));

    const res = await syncMutation<{ ok?: boolean; application?: Application; notification?: NotificationItem }>(
      "/api/applications",
      {
        method: "POST",
        body: JSON.stringify({
          jobId: job.id,
          candidateId: seeker.id,
          candidateName: seeker.name,
          candidateAvatar: seeker.avatar,
          candidateTitle: seeker.title,
          coverLetter,
          cvFileName: cvFileName || seeker.cvFileName,
          cvUrl,
          screeningAnswers,
        }),
      },
      "Could not submit application. Please sign in as a Job Seeker and try again.",
      () => {
        setApplications((prev) => prev.filter((a) => a.id !== tempId));
        setJobs((prev) =>
          prev.map((j) => (j.id === jobId ? { ...j, applicantCount: Math.max(0, j.applicantCount - 1) } : j))
        );
      }
    );
    if (res?.ok && res.application) {
      setApplications((prev) => prev.map((a) => (a.id === tempId ? res.application! : a)));
      if (res.notification) {
        setNotifications((prev) => [res.notification!, ...prev]);
      }
      showToast("Application submitted successfully!");
      return true;
    }
    return false;
  };

  const withdrawApplication = (appId: string) => {
    const target = applications.find((a) => a.id === appId);
    if (!target) return;
    setApplications((prev) => prev.filter((a) => a.id !== appId));
    setJobs((prev) =>
      prev.map((j) =>
        j.id === target.jobId ? { ...j, applicantCount: Math.max(0, j.applicantCount - 1) } : j
      )
    );
    void (async () => {
      const res = await syncMutation<{ ok?: boolean }>(
        `/api/applications/${appId}`,
        { method: "DELETE" },
        "Could not withdraw application.",
        () => {
          setApplications((prev) => [target, ...prev]);
          setJobs((prev) =>
            prev.map((j) => (j.id === target.jobId ? { ...j, applicantCount: j.applicantCount + 1 } : j))
          );
        }
      );
      if (res?.ok) {
        showToast(`Application for "${target.jobTitle}" withdrawn.`, "info");
      }
    })();
  };

  const updateApplicationStatus = (
    appId: string,
    newStatus: ApplicationStatus,
    notes?: string,
    rating?: number
  ) => {
    const prevApp = applications.find((a) => a.id === appId);
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: newStatus,
              rating: typeof rating === "number" ? rating : app.rating,
              statusNotes: notes || (app.status !== newStatus ? `Status updated to ${newStatus}.` : app.statusNotes),
            }
          : app
      )
    );
    void (async () => {
      const res = await syncMutation<{ ok?: boolean; application?: Application }>(
        `/api/applications/${appId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ status: newStatus, notes, rating }),
        },
        "Could not update candidate application.",
        () => {
          if (prevApp) {
            setApplications((prev) => prev.map((a) => (a.id === appId ? prevApp : a)));
          }
        }
      );
      if (res?.ok && (typeof rating !== "number" || notes)) {
        showToast(`Status updated: ${newStatus}`);
      }
    })();
  };

  const postNewJob = (
    jobData: Omit<Job, "id" | "postedDate" | "applicantCount"> & { paymentTxRef?: string; useRetainer?: boolean }
  ) => {
    const tempId = `job-${Date.now()}`;
    const optimistic: Job = {
      ...jobData,
      approved: jobData.status === "Draft" ? false : role === "admin",
      id: tempId,
      postedDate: "Just now",
      applicantCount: 0,
    };
    setJobs((prev) => [optimistic, ...prev]);

    void (async () => {
      const res = await syncMutation<{ ok?: boolean; job?: Job }>(
        "/api/jobs",
        {
          method: "POST",
          body: JSON.stringify(jobData),
        },
        "Could not publish vacancy. Please verify payment and employer permissions.",
        () => setJobs((prev) => prev.filter((j) => j.id !== tempId))
      );
      if (res?.ok && res.job) {
        setJobs((prev) => prev.map((j) => (j.id === tempId ? res.job! : j)));
        showToast(
          jobData.status === "Draft"
            ? "Vacancy saved as draft!"
            : role === "admin"
              ? "Vacancy approved and published live!"
              : `Vacancy sent to Azmera Admin for approval & ${AZMERA_TELEGRAM_HANDLE} broadcast!`,
          "success"
        );
      }
    })();
  };

  const updateJob = (jobId: string, updates: Partial<Job> & { paymentTxRef?: string }) => {
    const prevJob = jobs.find((j) => j.id === jobId);
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, ...updates } : j)));
    setEditingJob(null);
    void (async () => {
      const res = await syncMutation<{ ok?: boolean; job?: Job }>(
        `/api/jobs/${jobId}`,
        {
          method: "PATCH",
          body: JSON.stringify(updates),
        },
        "Could not update vacancy.",
        () => {
          if (prevJob) setJobs((prev) => prev.map((j) => (j.id === jobId ? prevJob : j)));
        }
      );
      if (res?.ok && res.job) {
        setJobs((prev) => prev.map((j) => (j.id === jobId ? res.job! : j)));
        showToast("Vacancy updated successfully!", "success");
      } else if (res?.ok) {
        showToast("Vacancy updated successfully!", "success");
      }
    })();
  };

  const closeJob = (jobId: string) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target) return;
    const nextStatus = target.status === "Active" ? "Closed" : "Active";
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, status: nextStatus } : j)));
    void (async () => {
      const res = await syncMutation<{ ok?: boolean }>(
        `/api/jobs/${jobId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ status: nextStatus }),
        },
        "Could not update job status.",
        () => setJobs((prev) => prev.map((j) => (j.id === jobId ? target : j)))
      );
      if (res?.ok) {
        showToast("Job status updated");
      }
    })();
  };

  const deleteJob = (jobId: string) => {
    const target = jobs.find((j) => j.id === jobId);
    setJobs((prev) => prev.filter((j) => j.id !== jobId));
    void (async () => {
      const res = await syncMutation<{ ok?: boolean }>(
        `/api/jobs/${jobId}`,
        { method: "DELETE" },
        "Could not delete vacancy.",
        () => {
          if (target) setJobs((prev) => [target, ...prev]);
        }
      );
      if (res?.ok) {
        showToast("Vacancy deleted.", "info");
      }
    })();
  };

  const toggleJobApproval = (jobId: string) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target) return;
    const nextApproved = !target.approved;
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, approved: nextApproved } : j)));
    void (async () => {
      const res = await syncMutation<{ ok?: boolean; job?: Job }>(
        `/api/jobs/${jobId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ approved: nextApproved }),
        },
        "Only administrators can approve or revoke vacancies.",
        () => setJobs((prev) => prev.map((j) => (j.id === jobId ? target : j)))
      );
      if (res?.ok) {
        if (res.job) {
          setJobs((prev) => prev.map((j) => (j.id === jobId ? res.job! : j)));
        }
        showToast(
          nextApproved
            ? `Vacancy verified, published live & syndicated to ${AZMERA_TELEGRAM_HANDLE}!`
            : "Job listing set to Pending Review",
          nextApproved ? "success" : "info"
        );
      }
    })();
  };

  const toggleCompanyVerified = (companyId: string) => {
    const target = companies.find((c) => c.id === companyId);
    if (!target) return;
    const next = !target.verified;
    setCompanies((prev) =>
      prev.map((c) => {
        if (c.id !== companyId) return c;
        if (company.id === companyId) setCompanyState({ ...c, verified: next });
        return { ...c, verified: next };
      })
    );
    setJobs((prev) =>
      prev.map((j) => (j.companyId === companyId ? { ...j, verified: next } : j))
    );
    void (async () => {
      const res = await syncMutation<{ ok?: boolean; company?: Company }>(
        "/api/companies",
        {
          method: "PATCH",
          body: JSON.stringify({ id: companyId, updates: { verified: next } }),
        },
        "Only administrators can verify company KYC status.",
        () => {
          setCompanies((prev) => prev.map((c) => (c.id === companyId ? target : c)));
          if (company.id === companyId) setCompanyState(target);
          setJobs((prev) =>
            prev.map((j) => (j.companyId === companyId ? { ...j, verified: target.verified } : j))
          );
        }
      );
      if (res?.ok) {
        showToast(`${target.name} KYC status: ${next ? "Verified" : "Pending"}`, next ? "success" : "info");
      }
    })();
  };

  const selectCandidate = (candId: string | null) => setSelectedCandidateId(candId);

  const scheduleInterview = (interviewData: Omit<Interview, "id">) => {
    const tempId = `int-${Date.now()}`;
    const newInterview: Interview = { ...interviewData, id: tempId };
    setInterviews((prev) => [newInterview, ...prev]);
    if (interviewData.applicationId) {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === interviewData.applicationId
            ? {
                ...app,
                status: "Interview",
                statusNotes: `Interview scheduled for ${interviewData.date} at ${interviewData.time}`,
              }
            : app
        )
      );
    }
    void (async () => {
      const res = await syncMutation<{ ok?: boolean; interview?: Interview }>(
        "/api/interviews",
        {
          method: "POST",
          body: JSON.stringify(interviewData),
        },
        "Could not schedule interview.",
        () => setInterviews((prev) => prev.filter((iv) => iv.id !== tempId))
      );
      if (res?.ok && res.interview) {
        setInterviews((prev) => prev.map((iv) => (iv.id === tempId ? res.interview! : iv)));
        showToast("Interview scheduled!");
      }
    })();
  };

  const updateInterview = async (
    interviewId: string,
    updates: {
      status?: "Confirmed" | "Reschedule Requested" | "Completed" | "Cancelled";
      locationOrLink?: string;
    }
  ): Promise<boolean> => {
    const prevIv = interviews.find((i) => i.id === interviewId);
    const trimmedLink =
      typeof updates.locationOrLink === "string" ? updates.locationOrLink.trim() : undefined;
    const cleanUpdates = {
      ...(updates.status ? { status: updates.status } : {}),
      ...(trimmedLink ? { locationOrLink: trimmedLink } : {}),
    };
    if (!cleanUpdates.status && !cleanUpdates.locationOrLink) return false;

    setInterviews((prev) =>
      prev.map((i) => (i.id === interviewId ? { ...i, ...cleanUpdates } : i))
    );
    const res = await syncMutation<{ ok?: boolean; interview?: Interview }>(
      `/api/interviews/${interviewId}`,
      {
        method: "PATCH",
        body: JSON.stringify(cleanUpdates),
      },
      "Could not update interview.",
      () => {
        if (prevIv) setInterviews((prev) => prev.map((i) => (i.id === interviewId ? prevIv : i)));
      }
    );
    if (res?.ok) {
      if (res.interview) {
        setInterviews((prev) => prev.map((i) => (i.id === interviewId ? res.interview! : i)));
      }
      if (cleanUpdates.locationOrLink && !cleanUpdates.status) {
        showToast("Google Meet link saved & shared with participant!", "success");
      } else if (cleanUpdates.status) {
        showToast(
          cleanUpdates.status === "Confirmed"
            ? "Interview attendance confirmed!"
            : cleanUpdates.status === "Completed"
            ? "Interview marked as completed!"
            : cleanUpdates.status === "Reschedule Requested"
            ? "Reschedule request sent to hiring team."
            : "Interview declined.",
          cleanUpdates.status === "Confirmed" || cleanUpdates.status === "Completed" ? "success" : "info"
        );
      }
      return true;
    }
    return false;
  };

  const respondToInterview = (
    interviewId: string,
    status: "Confirmed" | "Reschedule Requested" | "Completed" | "Cancelled"
  ) => {
    void updateInterview(interviewId, { status });
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    void apiFetch("/api/notifications", {
      method: "PATCH",
      body: JSON.stringify({ id }),
    });
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("All notifications marked as read");
    void apiFetch("/api/notifications", {
      method: "PATCH",
      body: JSON.stringify({ markAll: true, role }),
    });
  };

  const userNotifications = notifications.filter((n) => {
    if (role === "admin") return n.targetRole === "admin" || !n.targetRole;
    if (role === "employer") return n.targetRole === "employer" || !n.targetRole;
    if (role === "seeker") return n.targetRole === "seeker" || !n.targetRole;
    return false;
  });

  const unreadCount = userNotifications.filter((n) => !n.read).length;

  const selectedJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];
  const selectedCandidate = selectedCandidateId
    ? candidates.find((c) => c.id === selectedCandidateId) || null
    : null;

  const openConversationWith = useCallback(
    async (opts: {
      seekerId?: string;
      companyId?: string;
      participantName: string;
      participantAvatar?: string;
      jobTitle?: string;
    }) => {
      if (role === "guest") {
        showToast("Please sign in to send direct messages.", "info");
        setTabState("signin");
        return;
      }
      const res = await apiFetch<{ ok?: boolean; conversation?: Conversation; error?: string }>(
        "/api/messages/conversations",
        {
          method: "POST",
          body: JSON.stringify(opts),
        }
      );
      if (res?.ok && res.conversation) {
        setPendingConversation(res.conversation);
      } else {
        setPendingConversation({
          id: `conv-${opts.seekerId || opts.companyId || Date.now()}`,
          participantId: role === "seeker" ? opts.companyId || "employer" : opts.seekerId || "seeker",
          participantName: opts.participantName,
          participantAvatar:
            opts.participantAvatar ||
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=160&auto=format&fit=crop&q=80",
          participantRole: role === "seeker" ? "employer" : "seeker",
          jobTitle: opts.jobTitle,
          lastMessage: "Started conversation",
          lastMessageTime: "Just now",
          unreadCount: 0,
          messages: [],
        });
      }
      setTabState("messages");
      try {
        localStorage.setItem("azm_tab", "messages");
      } catch {
        // ignore
      }
    },
    [role, showToast]
  );

  const updateSiteCms = useCallback(
    async (next: Partial<SiteCmsConfig> | SiteCmsConfig): Promise<boolean> => {
      const res = await syncMutation<{ ok?: boolean; siteCms?: SiteCmsConfig }>(
        "/api/admin/cms",
        {
          method: "PUT",
          body: JSON.stringify(next),
        },
        "Only administrators can update live Site CMS settings."
      );
      if (res?.ok && res.siteCms) {
        setSiteCms(res.siteCms);
        showToast("Site CMS settings published live to PostgreSQL!", "success");
        return true;
      }
      return false;
    },
    [syncMutation, showToast]
  );

  const resetSiteCms = useCallback(async (): Promise<boolean> => {
    const res = await syncMutation<{ ok?: boolean; siteCms?: SiteCmsConfig }>(
      "/api/admin/cms/reset",
      { method: "POST" },
      "Could not reset Site CMS defaults."
    );
    if (res?.ok && res.siteCms) {
      setSiteCms(res.siteCms);
      showToast("Site CMS restored to default configuration.", "info");
      return true;
    }
    return false;
  }, [syncMutation, showToast]);

  // ── Background Synchronization (visibility-aware) ──
  useEffect(() => {
    if (role === "guest") return;
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refreshBootstrap();
      }
    }, 25000);
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refreshBootstrap();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [role, refreshBootstrap]);

  // ── Dynamic Page Title for Accessibility & Browser Tabs ──
  useEffect(() => {
    if (typeof document === "undefined") return;
    const baseTitle = "Azmera Jobs";
    const labels: Record<string, string> = {
      landing: "Your Trusted Partner in Jobs Across Ethiopia",
      search: "Browse Verified Jobs",
      "job-details": selectedJob ? `${selectedJob.title} at ${selectedJob.companyName}` : "Vacancy Details",
      dashboard: "Seeker Dashboard",
      applications: "My Applications",
      saved: "Saved Jobs",
      profile: "My Profile & CV",
      "employer-dashboard": "Employer Console",
      "manage-jobs": "Manage Vacancies",
      "post-job": "Post a Job",
      applicants: "Applicants Pipeline",
      "talent-sourcing": "Talent Sourcing",
      interviews: "Interviews",
      "company-profile": "Company Profile",
      billing: "Billing & Payments",
      pricing: "Pricing & ETB Packages",
      messages: "Messages",
      signin: "Sign In",
      register: "Create Account",
      "role-selection": "Choose Role",
      "forgot-password": "Reset Password",
      "admin-dashboard": "Admin Governance Console",
      "admin-approvals": "Job Moderation Queue",
      "admin-payments": "Payment Audit Ledger",
      "admin-companies": "Enterprise KYC Verification",
      "admin-talent": "Talent Directory & Placements",
    };
    const subtitle = labels[tab];
    document.title = subtitle ? `${subtitle} — ${baseTitle}` : `${baseTitle} – Your Trusted Partner in Jobs`;
  }, [tab, selectedJob]);

  const [nowMs] = useState<number>(() => Date.now());

  const computedRetainer: RetainerSubscription | null = React.useMemo(() => {
    if (retainerState?.active) return retainerState;
    if (!nowMs) return null;
    const match = transactions.find((tx) => {
      if (tx.status !== "Completed") return false;
      if (tx.purpose !== "employer_subscription" && tx.sku !== "employer_subscription") return false;
      const expMs = tx.metadata?.expiresAt ? Date.parse(tx.metadata.expiresAt) : nowMs + 30 * 86400 * 1000;
      return Number.isFinite(expMs) && expMs > nowMs;
    });
    if (!match) return null;
    const expIso = match.metadata?.expiresAt || new Date(nowMs + 30 * 86400 * 1000).toISOString();
    const remainingDays = Math.max(1, Math.ceil((Date.parse(expIso) - nowMs) / 86400000));
    return {
      active: true,
      planName: "Monthly Hotel & Corporate Retainer",
      startedAt: match.metadata?.startedAt || new Date(nowMs).toISOString(),
      expiresAt: expIso,
      remainingDays,
      invoiceNumber: match.invoiceNumber,
      txRef: match.referenceNumber,
      specialistName: "Selamawit Tadesse (Senior Azmera Talent Specialist)",
    };
  }, [retainerState, transactions, nowMs]);

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        currentUser,
        authenticateCredentials,
        registerUserAccount,
        authenticateWithGoogle,
        logout,
        tab,
        setTab,
        theme,
        toggleTheme,
        lang,
        setLang,
        seeker,
        setSeeker,
        company,
        setCompany,
        companies,
        toggleCompanyVerified,
        jobs,
        selectedJob,
        selectJob,
        editingJob,
        setEditingJob,
        toggleSaveJob,
        savedJobIds,
        isJobSaved,
        postNewJob,
        updateJob,
        closeJob,
        deleteJob,
        toggleJobApproval,
        applications,
        applyToJob,
        withdrawApplication,
        updateApplicationStatus,
        hasApplied,
        candidates,
        selectedCandidate,
        selectCandidate,
        interviews,
        scheduleInterview,
        respondToInterview,
        updateInterview,
        jobAlertPrefs,
        setJobAlertPrefs,
        notifications: userNotifications,
        markNotificationRead,
        markAllNotificationsRead,
        unreadCount,
        searchQuery,
        setSearchQuery,
        selectedLocation,
        setSelectedLocation,
        selectedCategory,
        setSelectedCategory,
        fastTrackOnly,
        setFastTrackOnly,
        toastMessage,
        toastType,
        showToast,
        transactions,
        retainerSubscription: computedRetainer,
        addTransaction,
        openPaymentModal,
        closePaymentModal,
        pendingConversation,
        clearPendingConversation,
        openConversationWith,
        siteCms,
        updateSiteCms,
        resetSiteCms,
      }}
    >
      {children}
      {paymentModalOptions && (
        <PaymentModal options={paymentModalOptions} onClose={closePaymentModal} />
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
