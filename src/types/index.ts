export type UserRole = "guest" | "seeker" | "employer" | "admin";

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: "admin" | "employer" | "seeker";
  avatar?: string;
  title?: string;
  phone?: string;
  companyId?: string;
  companyName?: string;
  companyLogo?: string;
  loginTimestamp?: string;
}

export type ApplicationStatus =
  | "Submitted"
  | "Under Review"
  | "Shortlisted"
  | "Interview"
  | "Assessment"
  | "Offer"
  | "Hired"
  | "Rejected";

export interface StatusHistoryItem {
  status: ApplicationStatus;
  changedAt: string;
  note?: string;
  changedBy?: string;
}

export interface TalentPool {
  id: string;
  name: string;
  description?: string;
  candidateIds: string[];
  createdAt: string;
}

export interface MessageItem {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: "seeker" | "employer" | "admin";
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantRole: "seeker" | "employer" | "admin";
  jobTitle?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: MessageItem[];
}

export type JobType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Internship"
  | "Remote"
  | "Hybrid";

export type ExperienceLevel =
  | "Entry Level (0-1 yrs)"
  | "Mid Level (2-4 yrs)"
  | "Senior Level (5+ yrs)"
  | "Lead / Director";

export interface JobAttachment {
  id: string;
  name: string;
  size: string;
  type: "pdf" | "docx" | "image";
  url?: string;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  verified: boolean;
  location: string;
  workplaceType: "On-site" | "Hybrid" | "Remote";
  category: string;
  type: JobType;
  experienceLevel: ExperienceLevel;
  workingHours?: string;
  salaryMin: number;
  salaryMax: number;
  salaryCurrency: string; // "ETB"
  salaryPeriod: "monthly" | "yearly";
  description: string;
  richDescriptionHtml?: string;
  attachments?: JobAttachment[];
  flyerImage?: string;
  responsibilities: string[];
  qualifications: string[];
  skills: string[];
  postedDate: string;
  deadline: string;
  applicantCount: number;
  status: "Active" | "Paused" | "Closed" | "Draft";
  approved?: boolean;
  featured?: boolean;
  packageType?: "standard" | "featured" | "vip_broadcast";
  paymentStatus?: "unpaid" | "paid";
  directAgentApply?: boolean; // Fast-track direct application to Azmera via Telegram/Phone (as on Facebook)
  directContactPhone?: string;
  directTelegramHandle?: string;
  openingsCount?: number; // e.g. 124 for Skylight Hotel, 5 for UNICEF
  sourceCircular?: string; // e.g. "TDRF.ORG" or "Azmera Job Connect Direct Customer Intake"
  screeningQuestions?: string[];
  expiresAt?: string;
  preScreeningStatus?: "not_included" | "pending" | "in_progress" | "completed";
  preScreeningDeadline?: string;
  forwardingTelegram?: string;
  forwardingWhatsApp?: string;
  retainerCovered?: boolean;
  broadcastSummary?: {
    telegramSent?: boolean;
    multilingual?: { en: string; am: string; ti: string };
    sentAt?: string;
  };
}

export interface Candidate {
  id: string;
  name: string;
  avatar: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  bio: string;
  experienceYears: number;
  education: {
    institution: string;
    degree: string;
    field: string;
    graduationYear: string;
  }[];
  workHistory: {
    company: string;
    role: string;
    duration: string;
    description: string;
  }[];
  skills: string[];
  languages?: string[]; // e.g. ["English", "Amharic", "Tigrigna", "Afaan Oromo"]
  certifications?: { name: string; issuer: string; year: string }[];
  portfolioLinks?: { platform: string; url: string }[];
  privacySettings?: {
    hideContactUntilShortlisted: boolean;
    allowDatabaseSearch: boolean;
  };
  cvFileName: string;
  cvFileSize: string;
  cvList?: { id: string; name: string; size: string; updatedAt: string; url?: string }[];
  preferences?: {
    desiredRole: string;
    minSalary: number;
    preferredLocation: string;
  };
  profileCompletion: number; // e.g. 85
  isPremium?: boolean;
  premiumPlan?: string;
  premiumExpiresAt?: string;
  cvChangeCredits?: number;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  candidateName: string;
  candidateAvatar: string;
  candidateTitle: string;
  jobTitle: string;
  companyName: string;
  companyLogo: string;
  location: string;
  appliedDate: string;
  status: ApplicationStatus;
  statusNotes?: string;
  coverLetter: string;
  cvFileName: string;
  cvUrl?: string;
  interviewDate?: string;
  aiMatchScore?: number; // e.g. 94%
  isPriorityCandidate?: boolean;
  rating?: number; // 1 to 5 stars
  internalNotes?: string[];
  statusHistory?: StatusHistoryItem[];
  screeningAnswers?: Record<string, string>;
}

export interface Interview {
  id: string;
  applicationId: string;
  jobId: string;
  jobTitle: string;
  candidateId: string;
  candidateName: string;
  candidateAvatar: string;
  date: string;
  time: string;
  type: "Google Meet" | "In-person" | "Phone";
  locationOrLink: string;
  interviewerName: string;
  notes: string;
  status: "Scheduled" | "Confirmed" | "Reschedule Requested" | "Completed" | "Cancelled";
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  verified: boolean;
  industry: string;
  description: string;
  location: string;
  website: string;
  email: string;
  phone: string;
  employeeCount: string;
  foundedYear: string;
  activeJobsCount: number;
  bannerUrl: string;
  kycDocumentName?: string;
  kycDocumentUrl?: string;
  tinNumber?: string;
  commercialRegNumber?: string;
  licenseType?: string;
  teamMembers?: {
    id: string;
    name: string;
    email: string;
    title: string;
    role: "Company Admin" | "Recruiter" | "Interviewer";
    avatar: string;
    status: "Active" | "Invited";
  }[];
}

export interface CmsTestimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
}

export interface CmsPartner {
  id: string;
  name: string;
  tag: string;
  icon: "Building2" | "Landmark" | "CreditCard" | "Globe2" | "Users" | "Code";
}

export interface CmsRegionalHub {
  id: string;
  city: string;
  label: string;
  countLabel: string;
}

export interface CmsSocialLink {
  id: string;
  name: string;
  label: string;
  href: string;
  enabled: boolean;
}

export interface CmsPricingPlan {
  sku: "job_post_standard" | "job_post_featured" | "social_broadcast_vip" | "employer_subscription";
  purpose: "job_post_standard" | "job_post_featured" | "social_broadcast" | "employer_subscription";
  badge: string;
  title: string;
  priceEtb: number;
  periodLabel: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export interface SiteCmsConfig {
  brand: {
    siteName: string;
    tagline: string;
    supportPhone: string;
    supportEmail: string;
    telegramHandle: string;
    telegramUrl: string;
  };
  announcement: {
    enabled: boolean;
    badge: string;
    text: string;
    ctaLabel: string;
    ctaTab: "search" | "pricing" | "role-selection" | "post-job";
  };
  hero: {
    eyebrowOverride: string;
    titlePart1Override: string;
    titlePart2Override: string;
    subtitleOverride: string;
    popularTags: string[];
    showStatsStrip: boolean;
    verifiedRateLabel: string;
    topCompRangeOverride: string;
  };
  matchmakingBanner: {
    enabled: boolean;
    title: string;
    badge: string;
    descriptionOverride: string;
  };
  sections: {
    showTrustedBy: boolean;
    showAdvantageBento: boolean;
    showFeaturedJobs: boolean;
    showTalentPool: boolean;
    showHowItWorks: boolean;
    showTestimonials: boolean;
    showPricing: boolean;
    showTelegramBanner: boolean;
  };
  trustedPartners: CmsPartner[];
  regionalHubs: CmsRegionalHub[];
  testimonials: CmsTestimonial[];
  paymentChannels: {
    telebirrMerchantId: string;
    telebirrShortCode: string;
    cbeAccountNumber: string;
    cbeMerchantId: string;
    mpesaShortcode: string;
  };
  pricingPlans: CmsPricingPlan[];
  footer: {
    descriptionOverride: string;
    copyrightOverride: string;
    privacyPolicyText: string;
    termsOfServiceText: string;
    verificationStandardsText: string;
    socialLinks: CmsSocialLink[];
  };
  updatedAt?: string;
  updatedBy?: string;
}

export interface DisputeItem {
  id: string;
  reportedItem: string;
  reporterName: string;
  category: string;
  reason: string;
  status: "Pending Action" | "Sanction Applied" | "Dismissed";
  severity: "High" | "Medium" | "Low";
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: "application" | "interview" | "job_alert" | "system";
  targetRole: "seeker" | "employer" | "admin" | "both";
}

export interface JobCategory {
  id: string;
  name: string;
  icon: string;
  jobCount: number;
  popular?: boolean;
}

// ── Monetization & Payment Methods (Telebirr, CBE, M-Pesa) ──
export type PaymentMethodType = "telebirr" | "cbe" | "mpesa";

export type PaymentPurpose =
  | "job_post_standard"
  | "job_post_featured"
  | "social_broadcast"
  | "talent_unlock"
  | "employer_subscription"
  | "seeker_premium"
  | "seeker_cv_update"
  | "seeker_cv_review"
  | "seeker_profile_boost"
  | "service_payment";

export interface PaymentTransaction {
  id: string;
  sku?: string;
  amount: number; // in ETB
  currency: "ETB";
  method: PaymentMethodType;
  purpose: PaymentPurpose;
  purposeLabel: string;
  status: "Completed" | "Pending" | "Failed";
  referenceNumber: string;
  payerPhoneOrAccount: string;
  createdAt: string;
  invoiceNumber: string;
  companyName?: string;
  ownerUserId?: string;
  verifiedBy?: "chapa_api" | "chapa_webhook" | "sandbox" | "admin";
  gatewayReference?: string;
  metadata?: {
    jobId?: string;
    jobTitle?: string;
    candidateId?: string;
    candidateName?: string;
    packageId?: string;
    packageName?: string;
    packageType?: string;
    usedForJobId?: string;
    startedAt?: string;
    expiresAt?: string;
  };
}

export interface RetainerSubscription {
  active: boolean;
  planName: string;
  startedAt: string;
  expiresAt: string;
  remainingDays: number;
  invoiceNumber: string;
  txRef: string;
  specialistName: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  amharicName: string;
  price: number;
  currency: "ETB";
  billingPeriod?: string;
  description: string;
  features: string[];
  recommended?: boolean;
  badge?: string;
}

export interface PaymentModalOptions {
  sku?: string;
  amount: number;
  purpose: PaymentPurpose;
  purposeLabel: string;
  title?: string;
  description?: string;
  metadata?: PaymentTransaction["metadata"] & Record<string, string | number | boolean | undefined>;
  pendingJobData?: Omit<Job, "id" | "postedDate" | "applicantCount">;
  onSuccess?: (transaction: PaymentTransaction) => void;
}
