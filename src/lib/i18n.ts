 import { AZMERA_TELEGRAM_HANDLE } from "./constants";

export type LangCode = "en" | "am" | "om" | "ti";

export type TranslationKey =
  | "home"
  | "exploreJobs"
  | "forEmployers"
  | "explore"
  | "pricingPlans"
  | "howItWorks"
  | "telegramChannel"
  | "salaryGuide"
  | "applications"
  | "savedJobs"
  | "myProfile"
  | "dashboard"
  | "manageJobs"
  | "applicants"
  | "findTalent"
  | "careerHub"
  | "moreTools"
  | "messages"
  | "interviews"
  | "companyProfile"
  | "adminConsole"
  | "jobApprovals"
  | "operations"
  | "paymentAudit"
  | "verifiedEmployers"
  | "talentDirectory"
  | "signIn"
  | "getStarted"
  | "postJob"
  | "searchPlaceholder"
  | "allLocations"
  | "findJobs"
  | "applyNow"
  | "saveJob"
  | "viewJob"
  | "salary"
  | "submitted"
  | "underReview"
  | "shortlisted"
  | "interview"
  | "assessment"
  | "offerExtended"
  | "hired"
  | "accepted"
  | "rejected"
  | "typeHere"
  | "coverLetter"
  | "submit"
  | "cancel"
  | "save"
  | "saved"
  | "edit"
  | "skills"
  | "experience"
  | "education"
  | "about"
  | "contact"
  | "fullTime"
  | "partTime"
  | "contract"
  | "remote"
  | "hybrid"
  | "onSite"
  | "welcome"
  | "tagline"
  | "entryLevel"
  | "midLevel"
  | "seniorLevel"
  | "schedule"
  | "shortlist"
  | "reject"
  | "viewProfile"
  | "downloadCV"
  | "publishJob"
  | "previewJob"
  | "jobTitle"
  | "category"
  | "description"
  | "responsibilities"
  | "qualifications"
  | "deadline"
  | "currency"
  | "verifiedEmployer"
  | "jobSeeker"
  | "employer"
  | "administrator"
  | "activeSession"
  // Landing & Hero
  | "heroBadge"
  | "heroTitlePart1"
  | "heroTitlePart2"
  | "heroSubtitle"
  | "heroSearchPlaceholder"
  | "heroLocationPlaceholder"
  | "allCategories"
  | "searchJobs"
  | "popular"
  | "activeJobs"
  | "companies"
  | "jobSeekersCount"
  | "statVerifiedJobs"
  | "statEmployers"
  | "statTelegram"
  | "statMatchRate"
  | "successRate"
  | "trustedBy"
  | "recruitmentAdvantageTitle"
  | "recruitmentAdvantageSubtitle"
  | "modernRecruitmentStandard"
  | "directScreeningTitle"
  | "directScreeningDesc"
  | "zeroAgencyFee"
  | "viewFastTrack"
  | "salaryTransparencyTitle"
  | "salaryTransparencyDesc"
  | "wordCircularTitle"
  | "wordCircularDesc"
  | "downloadToR"
  | "applyTelegram"
  | "postJobNavy"
  | "verifiedOnly"
  | "jobMatchDesc"
  | "popularCategoriesTitle"
  | "popularCategoriesSubtitle"
  | "latestOpportunities"
  | "viewDetails"
  | "apply"
  | "telegramBannerTitle"
  | "telegramBannerDesc"
  | "joinTelegramBtn"
  // Search & Filters
  | "filterBySector"
  | "employmentType"
  | "experienceLevel"
  | "minMonthlySalary"
  | "sortBy"
  | "latest"
  | "highestSalary"
  | "minSalary"
  | "noJobsFound"
  | "tryAdjustingFilters"
  | "filterJobs"
  | "resetAll"
  | "allTypes"
  | "allExperience"
  | "allSectors"
  | "sector"
  | "showingJobs"
  | "newestFirst"
  | "clearFilters"
  | "quickApply"
  | "exploreMoreOpenings"
  | "interviewScheduled"
  | "assessmentStage"
  | "offer"
  | "notSelected"
  | "billingGateways"
  // Applications
  | "myJobApplications"
  | "applicationsSubtitle"
  | "messageRecruiter"
  | "joinInterviewRoom"
  | "applicationId"
  // Auth & Navigation
  | "notifications"
  | "unread"
  | "markAllRead"
  | "noNotifications"
  | "signOut"
  | "switchToEmployer"
  | "switchToEmployee"
  | "switchToAdmin"
  | "register"
  | "welcomeBack"
  | "signInSubtitle"
  | "signInNow"
  | "createAccount"
  | "forgotPasswordQuestion"
  | "noAccountYet"
  | "registerNow"
  | "alreadyHaveAccount"
  | "joinAzmera"
  | "selectAccountType"
  | "lookingForJob"
  | "hiringTalent"
  | "continueBtn"
  | "backToSignIn"
  | "resetPassword"
  // Seeker Views
  | "totalApplied"
  | "activeCandidacies"
  | "hrScreening"
  | "passedQualifications"
  | "actionRequired"
  | "profileStrength"
  | "completeProfile"
  | "recommendedForYou"
  | "matchesYourSkills"
  | "seeAll"
  | "savedJobsTitle"
  | "noSavedJobs"
  | "findMoreJobs"
  | "noApplicationsFound"
  | "appliedOn"
  | "attachedCv"
  | "backToVacancies"
  | "roleOverview"
  | "keyResponsibilities"
  | "applyForPosition"
  | "applicationSubmitted"
  | "monthlyCompensation"
  | "applicationDeadline"
  | "applicantsSoFar"
  | "similarJobs"
  | "aboutMe"
  | "workExperience"
  | "educationCredentials"
  | "curriculumVitae"
  | "replaceCv"
  | "addSkill"
  // Employer Views
  | "employerDashboardTitle"
  | "postNewVacancy"
  | "totalActiveJobs"
  | "totalApplicants"
  | "interviewsScheduled"
  | "jobPerformanceOverview"
  | "recentApplications"
  | "viewAllApplicants"
  | "manageVacancies"
  | "allStatus"
  | "activeStatus"
  | "pausedStatus"
  | "closedStatus"
  | "applicantTracking"
  | "pipelineKanban"
  | "cardsGrid"
  | "talentSourcingTitle"
  | "talentPools"
  | "inviteToApply"
  | "interviewManagementTitle"
  | "companyProfileTitle"
  | "hrTeam"
  | "billingTitle"
  | "packagesTab"
  | "transactionsTab"
  | "gatewaysTab"
  // Admin Console
  | "commandCenterTitle"
  | "commandCenterSubtitle"
  | "superuserSession"
  | "totalSettledRevenue"
  | "activeJobPostings"
  | "employersEnterprises"
  | "talentPoolLabel"
  | "moderationKyc"
  | "financeGateways"
  | "trustSafety"
  | "telegramBroadcast"
  | "jobListingApprovals"
  | "enterpriseKyc"
  | "paymentLedger"
  | "talentPlacements"
  | "userGovernance"
  | "fraudDisputes"
  | "auditTrail"
  | "telegramSyndication"
  | "jumpToView"
  | "approveListing"
  | "revokeApproval"
  | "approvedLive"
  | "pendingVerification"
  | "viewReceipt"
  | "viewDocs"
  | "inspectProfile"
  | "suspendAccount"
  | "reinstateUser"
  | "sanctionEmployer"
  | "dismissReport"
  | "triggerBroadcast"
  // Landing Extra & Messages
  | "featuredVacancies"
  | "multiRegionalTitle"
  | "multiRegionalDesc"
  | "howItWorksTitle"
  | "howItWorksSubtitle"
  | "pricingTitle"
  | "pricingSubtitle"
  | "messagesTitle"
  | "typeMessage"
  | "sendBtn"
  | "nextStep"
  | "backBtn"
  | "submitApplication"
  | "withdrawApplication"
  | "confirmInterview"
  | "requestReschedule"
  | "saveAsDraft"
  | "editVacancy"
  | "updateVacancy"
  | "compareCandidates"
  | "jobAlerts"
  | "continueWithGoogle"
  | "verifyOtp"
  | "draftStatus"
  | "printResume"
  | "accountSettings"
  | "deactivateAccount"
  | "switchOrganization"
  | "chooseStandard"
  | "directApplyBadge"
  | "standardPlan"
  | "featuredPlan"
  | "vipPlan"
  | "mostPopular"
  | "officialCircular"
  | "switchSessionLabel"
  | "languagesFluency"
  | "expressModeLabel"
  | "advancedWordModeLabel"
  | "rolePresetsLabel";

type Translations = Record<LangCode, Record<TranslationKey, string>>;

export const translations: Translations = {
  en: {
    home: "Home",
    exploreJobs: "Browse Jobs",
    forEmployers: "For Employers",
    explore: "Explore",
    pricingPlans: "Pricing & Plans",
    howItWorks: "How It Works",
    telegramChannel: "Telegram Fast-Track",
    salaryGuide: "Salary Transparency",
    applications: "Applications",
    savedJobs: "Saved Jobs",
    myProfile: "My Profile & CV",
    dashboard: "Dashboard",
    manageJobs: "Manage Jobs",
    applicants: "Applicants",
    findTalent: "Find Talent",
    careerHub: "Career Hub",
    moreTools: "More Tools",
    messages: "Messages",
    interviews: "Interviews",
    companyProfile: "Company Profile",
    adminConsole: "Admin Console",
    jobApprovals: "Job Approvals",
    operations: "Operations",
    paymentAudit: "Payment Audit",
    verifiedEmployers: "Verified Employers",
    talentDirectory: "Talent Directory",
    signIn: "Sign In",
    getStarted: "Get Started",
    postJob: "Post a Job",
    searchPlaceholder: "Job title, skill or company…",
    allLocations: "All Locations (Ethiopia)",
    findJobs: "Find Jobs",
    applyNow: "Apply Now",
    saveJob: "Save Job",
    viewJob: "View Job",
    salary: "Salary",
    submitted: "Submitted",
    underReview: "Under Review",
    shortlisted: "Shortlisted",
    interview: "Interview",
    assessment: "Assessment",
    offerExtended: "Offer Extended",
    hired: "Hired",
    accepted: "Hired",
    rejected: "Not Selected",
    typeHere: "Type here…",
    coverLetter: "Cover Letter",
    submit: "Submit",
    cancel: "Cancel",
    save: "Save",
    saved: "Saved",
    edit: "Edit",
    skills: "Skills",
    experience: "Experience",
    education: "Education",
    about: "About",
    contact: "Contact",
    fullTime: "Full-time",
    partTime: "Part-time",
    contract: "Contract",
    remote: "Remote",
    hybrid: "Hybrid",
    onSite: "On-site",
    welcome: "Welcome",
    tagline: "YOUR TRUSTED PARTNER IN JOBS",
    entryLevel: "Entry Level",
    midLevel: "Mid Level",
    seniorLevel: "Senior Level",
    schedule: "Schedule Interview",
    shortlist: "Shortlist",
    reject: "Reject",
    viewProfile: "View Profile",
    downloadCV: "Download CV",
    publishJob: "Publish Job",
    previewJob: "Preview Job",
    jobTitle: "Job Title",
    category: "Category",
    description: "Description",
    responsibilities: "Responsibilities",
    qualifications: "Qualifications",
    deadline: "Deadline",
    currency: "ETB",
    verifiedEmployer: "Verified Employer",
    jobSeeker: "Job Seeker",
    employer: "Employer",
    administrator: "System Admin",
    activeSession: "Active Session",
    // Landing & Hero
    heroBadge: "#1 JOB PORTAL PLATFORM 2026 • ETHIOPIA",
    heroTitlePart1: "Find Your Dream Job",
    heroTitlePart2: "In Ethiopia",
    heroSubtitle: "Discover thousands of verified opportunities from top companies across every industry. Connecting talent with opportunity with transparent ETB salaries.",
    heroSearchPlaceholder: "Job title or keyword",
    heroLocationPlaceholder: "City or remote",
    allCategories: "All Categories",
    searchJobs: "Search Jobs",
    popular: "Popular:",
    activeJobs: "Active Jobs",
    companies: "Companies",
    jobSeekersCount: "Job Seekers",
    statVerifiedJobs: "Verified Jobs",
    statEmployers: "Employers",
    statTelegram: "Telegram Members",
    statMatchRate: "Match Rate",
    successRate: "Success Rate",
    trustedBy: "TRUSTED BY ETHIOPIA'S INDUSTRY LEADERS & GLOBAL DEVELOPMENT PARTNERS",
    recruitmentAdvantageTitle: "Why Top Ethiopian Employers & Talent Choose Azmera",
    recruitmentAdvantageSubtitle: "A purpose-built platform engineered to eliminate ghost jobs, accelerate candidate screening, and offer 100% salary transparency.",
    modernRecruitmentStandard: "THE MODERN RECRUITMENT STANDARD",
    directScreeningTitle: "Direct Agent Screening & Fast-Track Application",
    directScreeningDesc: `Skip the resume black hole. For direct customer orders (such as hospitality staff at Skylight, office/finance roles, or site engineers), candidates apply directly to Azmera via Telegram (${AZMERA_TELEGRAM_HANDLE}), getting matched with hiring managers in under 48 hours.`,
    zeroAgencyFee: "Zero agency fee for job seekers • Fast telephone screening",
    viewFastTrack: "View Fast-Track Openings",
    salaryTransparencyTitle: "Guaranteed ETB Salary Transparency",
    salaryTransparencyDesc: "Every vacancy mandates clear monthly compensation in ETB. No more hidden compensation or awkward final interviews.",
    wordCircularTitle: "Structured Job Circulars",
    wordCircularDesc: "Employers author complete vacancies with rich headings, bullets, tables, flyer banners, and downloadable official PDF circulars.",
    downloadToR: "Downloadable Terms of Reference (ToR)",
    applyTelegram: "Apply on Telegram",
    postJobNavy: "Post a Job",
    verifiedOnly: "100% VERIFIED",
    jobMatchDesc: "Fast-track your job application directly with our talent matching team for vacancies in Addis Ababa, Mekelle, Hawassa, and nationwide.",
    popularCategoriesTitle: "Popular Job Categories",
    popularCategoriesSubtitle: "Explore opportunities across key Ethiopian economic and growth sectors.",
    latestOpportunities: "Latest Verified Opportunities",
    viewDetails: "View Details",
    apply: "Apply Now",
    telegramBannerTitle: "Join Ethiopia's Largest Job Network on Telegram",
    telegramBannerDesc: "Get instant vacancy circulars, interview invitations, and verified salary benchmarks delivered directly to your phone.",
    joinTelegramBtn: `Join ${AZMERA_TELEGRAM_HANDLE} on Telegram`,
    // Search & Filters
    filterBySector: "Filter by Sector",
    employmentType: "Employment Type",
    experienceLevel: "Experience Level",
    minMonthlySalary: "Minimum Monthly Salary (ETB)",
    sortBy: "Sort by",
    latest: "Latest",
    highestSalary: "Highest Salary",
    minSalary: "Min. Salary (ETB/mo)",
    noJobsFound: "No jobs match your search criteria",
    tryAdjustingFilters: "Try adjusting your filters, location, or search keywords.",
    filterJobs: "Filter Jobs",
    resetAll: "Reset All",
    allTypes: "All Types",
    allExperience: "All Experience",
    allSectors: "All Sectors",
    sector: "Sector:",
    showingJobs: "verified jobs in Ethiopia",
    newestFirst: "Newest First",
    clearFilters: "Clear All Filters",
    quickApply: "Quick Apply",
    exploreMoreOpenings: "Explore More Openings",
    interviewScheduled: "Interview Scheduled",
    assessmentStage: "Assessment Stage",
    offer: "Offer Extended",
    notSelected: "Not Selected",
    billingGateways: "Billing & Plans",
    // Applications
    myJobApplications: "My Job Applications",
    applicationsSubtitle: "Monitor your application status, interview schedules, and employer offers in real-time.",
    messageRecruiter: "Message Recruiter",
    joinInterviewRoom: "Join Interview Room",
    applicationId: "Application ID",
    // Auth & Navigation
    notifications: "Notifications",
    unread: "unread",
    markAllRead: "Mark all read",
    noNotifications: "No notifications yet.",
    signOut: "Sign Out",
    switchToEmployer: "Switch to Employer",
    switchToEmployee: "Switch to Employee",
    switchToAdmin: "Switch to Admin",
    register: "Register",
    welcomeBack: "Welcome Back",
    signInSubtitle: "Sign in to access your authenticated Azmera session",
    signInNow: "Sign In Now",
    createAccount: "Create Azmera Jobs Account",
    forgotPasswordQuestion: "Forgot Password?",
    noAccountYet: "Don't have an account?",
    registerNow: "Register Now",
    alreadyHaveAccount: "Already have an account?",
    joinAzmera: "Join Azmera Jobs",
    selectAccountType: "How do you plan to use Azmera Jobs?",
    lookingForJob: "I am looking for a job",
    hiringTalent: "I am hiring talent",
    continueBtn: "Continue",
    backToSignIn: "Back to Sign In",
    resetPassword: "Reset Password",
    // Seeker Views
    totalApplied: "Total Applied",
    activeCandidacies: "Active candidacies",
    hrScreening: "HR Screening phase",
    passedQualifications: "Passed qualifications",
    actionRequired: "Action required",
    profileStrength: "Profile Strength",
    completeProfile: "Complete Profile",
    recommendedForYou: "Recommended Vacancies For You",
    matchesYourSkills: "Matches your skills",
    seeAll: "See All",
    savedJobsTitle: "Saved Jobs",
    noSavedJobs: "No saved jobs yet",
    findMoreJobs: "Find More Jobs",
    noApplicationsFound: "No applications in this category",
    appliedOn: "Applied on",
    attachedCv: "Attached CV",
    backToVacancies: "Back to Vacancies",
    roleOverview: "Role Overview",
    keyResponsibilities: "Key Responsibilities",
    applyForPosition: "Apply for Position",
    applicationSubmitted: "Application Submitted",
    monthlyCompensation: "Monthly Compensation",
    applicationDeadline: "Application Deadline",
    applicantsSoFar: "Applicants So Far",
    similarJobs: "Similar Vacancies",
    aboutMe: "About Me",
    workExperience: "Work Experience",
    educationCredentials: "Education & Credentials",
    curriculumVitae: "Curriculum Vitae (CV)",
    replaceCv: "Upload / Replace CV",
    addSkill: "Add Skill",
    // Employer Views
    employerDashboardTitle: "Recruitment Command Center",
    postNewVacancy: "Post New Vacancy",
    totalActiveJobs: "Total Active Jobs",
    totalApplicants: "Total Applicants",
    interviewsScheduled: "Interviews Scheduled",
    jobPerformanceOverview: "Job Performance Overview",
    recentApplications: "Recent Candidate Applications",
    viewAllApplicants: "View All Applicants",
    manageVacancies: "Manage Vacancies",
    allStatus: "All",
    activeStatus: "Active",
    pausedStatus: "Paused",
    closedStatus: "Closed",
    applicantTracking: "Applicant Tracking & Recruitment Pipeline",
    pipelineKanban: "Pipeline Kanban",
    cardsGrid: "Cards Grid",
    talentSourcingTitle: "Talent Discovery & Sourcing",
    talentPools: "Talent Pools",
    inviteToApply: "Invite to Apply",
    interviewManagementTitle: "Interview Management & Coordination",
    companyProfileTitle: "Company Profile & HR Workspace",
    hrTeam: "HR Team & Permissions",
    billingTitle: "Recruiter Billing & Payment Gateway",
    packagesTab: "Vacancy Packages",
    transactionsTab: "Payment Ledger",
    gatewaysTab: "Ethiopian Gateways",
    // Admin Console
    commandCenterTitle: "Azmera Jobs Central Command Center",
    commandCenterSubtitle: "Platform administration, job integrity moderation, user governance, and Ethiopian payment settlements (Telebirr, CBE Bank, M-Pesa).",
    superuserSession: "Superuser Root Session",
    totalSettledRevenue: "Total Settled Revenue",
    activeJobPostings: "Active Job Postings",
    employersEnterprises: "Employers & Enterprises",
    talentPoolLabel: "Talent Pool (Employees)",
    moderationKyc: "Moderation & KYC",
    financeGateways: "Finance & Gateways",
    trustSafety: "Trust & Safety",
    telegramBroadcast: "Telegram Broadcast",
    jobListingApprovals: "Job Listing Approvals",
    enterpriseKyc: "Enterprise KYC Verification",
    paymentLedger: "Telebirr / CBE / M-Pesa Ledger",
    talentPlacements: "Talent Placement Commissions",
    userGovernance: "User Governance & Ban Control",
    fraudDisputes: "Fraud Reports & Disputes",
    auditTrail: "Platform Security Audit Trail",
    telegramSyndication: "Telegram Bot Syndication",
    jumpToView: "Jump to View:",
    approveListing: "Approve Listing",
    revokeApproval: "Revoke Approval",
    approvedLive: "Approved & Live",
    pendingVerification: "Pending Verification",
    viewReceipt: "View Receipt",
    viewDocs: "View Docs",
    inspectProfile: "Inspect Profile",
    suspendAccount: "Suspend Account",
    reinstateUser: "Reinstate User",
    sanctionEmployer: "Sanction Employer",
    dismissReport: "Dismiss Report",
    triggerBroadcast: "Trigger Live Telegram Broadcast Now",
    // Landing Extra & Messages
    featuredVacancies: "Featured Vacancies in Ethiopia",
    multiRegionalTitle: "Multi-Regional Coverage & Local Languages",
    multiRegionalDesc: "Active employment pipelines serving Addis Ababa (Bole, Kazanchis, Summit 72), Mekelle (Tigray), Hawassa, and Dire Dawa with complete multilingual support in English, Amharic, Afaan Oromo, and Tigrigna.",
    howItWorksTitle: "How Azmera Jobs Works",
    howItWorksSubtitle: "Connecting verified Ethiopian employers with qualified candidates in 3 simple steps.",
    pricingTitle: "Transparent Ethiopian Payment Gateways & Pricing",
    pricingSubtitle: "Pay securely in Ethiopian Birr (ETB) via Telebirr, Commercial Bank of Ethiopia (CBE), or M-Pesa.",
    messagesTitle: "Direct Messages & Interviews",
    typeMessage: "Type your message here...",
    sendBtn: "Send",
    nextStep: "Next Step",
    backBtn: "Back",
    submitApplication: "Submit Application",
    withdrawApplication: "Withdraw",
    confirmInterview: "Confirm Interview",
    requestReschedule: "Request Reschedule",
    saveAsDraft: "Save as Draft",
    editVacancy: "Edit Vacancy",
    updateVacancy: "Save Changes",
    compareCandidates: "Compare Selected",
    jobAlerts: "Job Alerts",
    continueWithGoogle: "Continue with Google",
    verifyOtp: "Verify Phone OTP",
    draftStatus: "Draft",
    printResume: "Download / Print PDF CV",
    accountSettings: "Account Settings",
    deactivateAccount: "Deactivate Account",
    switchOrganization: "Organization",
    chooseStandard: "Choose Standard (500 ETB)",
    directApplyBadge: "Direct Fast-Track Apply",
    standardPlan: "Standard Listing",
    featuredPlan: "Featured Vacancy",
    vipPlan: "Mega Broadcast & Hiring",
    mostPopular: "Most Popular",
    officialCircular: "Official Vacancy Circular Flyer",
    switchSessionLabel: "Switch Session",
    languagesFluency: "Languages & Fluency",
    expressModeLabel: "60-Second Express Mode",
    advancedWordModeLabel: "Advanced Word Circular & ToR",
    rolePresetsLabel: "1-Click Role Presets",
  },
  am: {
    home: "መነሻ",
    exploreJobs: "ሥራዎችን ፈልግ",
    forEmployers: "ለቀጣሪዎች",
    explore: "አስስ",
    pricingPlans: "ዋጋ እና እቅዶች",
    howItWorks: "እንዴት እንደሚሰራ",
    telegramChannel: "የቴሌግራም ቻናል",
    salaryGuide: "የደሞዝ ግልጽነት መረጃ",
    applications: "ማመልከቻዎቼ",
    savedJobs: "የተቀመጡ ሥራዎች",
    myProfile: "መገለጫዬ እና ሲቪ",
    dashboard: "ዳሽቦርድ",
    manageJobs: "ሥራዎችን ያስተዳድሩ",
    applicants: "አመልካቾች",
    findTalent: "ባለሙያዎችን ፈልግ",
    careerHub: "የሥራ ማዕከል",
    moreTools: "ተጨማሪ መሣሪያዎች",
    messages: "መልእክቶች",
    interviews: "ቃለ-ምልልሶች",
    companyProfile: "የድርጅቱ መገለጫ",
    adminConsole: "የአስተዳዳሪ ማዕከል",
    jobApprovals: "የሥራ ማረጋገጫ",
    operations: "አስተዳደር",
    paymentAudit: "የክፍያ ኦዲት",
    verifiedEmployers: "የተረጋገጡ ቀጣሪዎች",
    talentDirectory: "የባለሙያዎች ማውጫ",
    signIn: "ግባ",
    getStarted: "ጀምር",
    postJob: "ክፍት ሥራ ያስታውቁ",
    searchPlaceholder: "የሥራ ርዕስ፣ ክህሎት ወይም ድርጅት…",
    allLocations: "ሁሉም የኢትዮጵያ ከተሞች",
    findJobs: "ሥራ ፈልግ",
    applyNow: "አሁን አመልክት",
    saveJob: "ሥራ አስቀምጥ",
    viewJob: "ሥራ ተመልከት",
    salary: "ደሞዝ",
    submitted: "ቀርቧል",
    underReview: "በግምገማ ላይ",
    shortlisted: "ተመርጧል",
    interview: "ቃለ-ምልልስ",
    assessment: "የክህሎት ምዘና",
    offerExtended: "የቅጥር ጥያቄ ቀርቧል",
    hired: "ተቀጥሯል",
    accepted: "ተቀጥሯል",
    rejected: "አልተመረጠም",
    typeHere: "እዚህ ይጻፉ…",
    coverLetter: "የሽፋን ደብዳቤ",
    submit: "አስገባ",
    cancel: "ሰርዝ",
    save: "አስቀምጥ",
    saved: "ተቀምጧል",
    edit: "አርትዕ",
    skills: "ክህሎቶች",
    experience: "የሥራ ልምድ",
    education: "የትምህርት ደረጃ",
    about: "ስለ ድርጅቱ",
    contact: "አድራሻ",
    fullTime: "ሙሉ ጊዜ",
    partTime: "የትርፍ ጊዜ",
    contract: "በኮንትራት",
    remote: "የርቀት ሥራ",
    hybrid: "ቅይጥ (ድብልቅ)",
    onSite: "በቢሮ የሚሰራ",
    welcome: "እንኳን ደህና መጡ",
    tagline: "በሥራ ፍለጋ አስተማማኝ አጋርዎ",
    entryLevel: "ጀማሪ ባለሙያ",
    midLevel: "መካከለኛ ባለሙያ",
    seniorLevel: "ከፍተኛ ባለሙያ",
    schedule: "ቃለ-ምልልስ ይያዙ",
    shortlist: "እጩ ዝርዝር ውስጥ አስገባ",
    reject: "ውድቅ አድርግ",
    viewProfile: "መገለጫ ይመልከቱ",
    downloadCV: "ሲቪ ያውርዱ",
    publishJob: "ሥራ ያውጡ",
    previewJob: "ቅድመ እይታ",
    jobTitle: "የሥራ መደብ",
    category: "የሥራ ዘርፍ",
    description: "የሥራ ዝርዝር መግለጫ",
    responsibilities: "ዋና ኃላፊነቶች",
    qualifications: "ተፈላጊ ችሎታዎች",
    deadline: "የማመልከቻ ማብቂያ ቀን",
    currency: "ብር (ETB)",
    verifiedEmployer: "የተረጋገጠ ቀጣሪ",
    jobSeeker: "ሥራ ፈላጊ",
    employer: "ቀጣሪ ድርጅት",
    administrator: "ሲስተም አስተዳዳሪ",
    activeSession: "ንቁ አካውንት",
    // Landing & Hero
    heroBadge: "የኢትዮጵያ ቀዳሚ የሥራ መድረክ 2026",
    heroTitlePart1: "ህልምዎን የሚመስል ሥራ",
    heroTitlePart2: "በኢትዮጵያ ያግኙ",
    heroSubtitle: "በሁሉም የሥራ ዘርፎች ከተረጋገጡ ታላላቅ ድርጅቶች በሺዎች የሚቆጠሩ ክፍት የሥራ ቦታዎችን በግልጽ የብር ደሞዝ ያግኙ።",
    heroSearchPlaceholder: "የሥራ መደብ ወይም ክህሎት",
    heroLocationPlaceholder: "ከተማ ወይም የርቀት",
    allCategories: "ሁሉም የሥራ ዘርፎች",
    searchJobs: "ሥራዎችን ፈልግ",
    popular: "ተፈላጊዎች:",
    activeJobs: "ንቁ ክፍት ሥራዎች",
    companies: "ቀጣሪ ድርጅቶች",
    jobSeekersCount: "ሥራ ፈላጊዎች",
    statVerifiedJobs: "የተረጋገጡ ሥራዎች",
    statEmployers: "ቀጣሪ ድርጅቶች",
    statTelegram: "የቴሌግራም አባላት",
    statMatchRate: "የቅጥር ስኬት",
    successRate: "የቅጥር ስኬት",
    trustedBy: "በኢትዮጵያ ቀዳሚ ድርጅቶች እና ዓለም አቀፍ አጋሮች የታመነ",
    recruitmentAdvantageTitle: "ቀዳሚ ቀጣሪዎች እና ባለሙያዎች ለምን አዝመራን ይመርጣሉ?",
    recruitmentAdvantageSubtitle: "የሐሰት ማስታወቂያዎችን ለማስቀረት፣ ፈጣን እጩ ማጣሪያ እና 100% የደሞዝ ግልጽነት ለማረጋገጥ የተዘጋጀ ዘመናዊ መድረክ።",
    modernRecruitmentStandard: "ዘመናዊው የቅጥር መሥፈርት",
    directScreeningTitle: "በአዝመራ ባለሙያዎች ፈጣን ማጣሪያ እና ቀጥታ ማመልከቻ",
    directScreeningDesc: "የሲቪ ጥበቃን ያስቀሩ። ለቀጥታ የሆስፒታሊቲ፣ የጥሪ ማዕከል እና የቢሮ ሥራዎች በቀጥታ በቴሌግራም ወይም በስልክ ያመልክቱ፤ በ48 ሰዓት ውስጥ ከቀጣሪዎች ጋር ይገናኙ።",
    zeroAgencyFee: "ለሥራ ፈላጊዎች ዜሮ የአገልግሎት ክፍያ • ፈጣን የስልክ ማጣሪያ",
    viewFastTrack: "የፈጣን ማመልከቻ ክፍት ቦታዎች",
    salaryTransparencyTitle: "100% የተረጋገጠ የብር ደሞዝ ግልጽነት",
    salaryTransparencyDesc: "እያንዳንዱ የሥራ ማስታወቂያ ግልጽ ወርሃዊ ደሞዝ በብር ያካትታል። የተደበቀ ደሞዝ ወይም አሳሳች መረጃ አይኖርም።",
    wordCircularTitle: "እንደ ዎርድ የተሟላ ይዘት ያላቸው የሥራ ማስታወቂያዎች",
    wordCircularDesc: "ቀጣሪዎች ዝርዝር መግለጫዎችን፣ የኃላፊነት ዝርዝርን፣ ሠንጠረዦችን እና የሚወርዱ ፒዲኤፍ ማስታወቂያዎችን ያሳትማሉ።",
    downloadToR: "የሥራ ዝርዝር መመሪያ (ToR) ያውርዱ",
    applyTelegram: "በቴሌግራም አመልክት",
    postJobNavy: "ክፍት ሥራ ያስታውቁ",
    verifiedOnly: "100% የተረጋገጠ",
    jobMatchDesc: "በአዲስ አበባ፣ በመቀሌ፣ በሐዋሳ እና በመላው ኢትዮጵያ ካሉ ክፍት የሥራ ቦታዎች ጋር በፍጥነት ይገናኙ።",
    popularCategoriesTitle: "ተፈላጊ የሥራ ዘርፎች",
    popularCategoriesSubtitle: "በዋና ዋና የኢትዮጵያ የኢኮኖሚ እና የዕድገት ዘርፎች ውስጥ ያሉ ክፍት ቦታዎችን ያስሱ።",
    latestOpportunities: "የቅርብ ጊዜ የተረጋገጡ ክፍት የሥራ ቦታዎች",
    viewDetails: "ዝርዝሩን ይመልከቱ",
    apply: "አሁን አመልክት",
    telegramBannerTitle: "በቴሌግራም የኢትዮጵያ ትልቁን የሥራ ማህበረሰብ ይቀላቀሉ",
    telegramBannerDesc: "አዳዲስ የሥራ ማስታወቂያዎችን፣ የቃለ-መጠይቅ ጥሪዎችን እና የደሞዝ መረጃዎችን በቀጥታ በስልክዎ ያግኙ።",
    joinTelegramBtn: `${AZMERA_TELEGRAM_HANDLE} ቴሌግራም ይቀላቀሉ`,
    // Search & Filters
    filterBySector: "በሥራ ዘርፍ ለይ",
    employmentType: "የቅጥር ሁኔታ",
    experienceLevel: "የሥራ ልምድ ደረጃ",
    minMonthlySalary: "ዝቅተኛ ወርሃዊ ደሞዝ (ብር)",
    sortBy: "ቅደም ተከተል",
    latest: "አዲስ የወጡ",
    highestSalary: "ከፍተኛ ደሞዝ",
    minSalary: "ዝቅተኛ ደሞዝ (ETB/ወር)",
    noJobsFound: "ምንም የተገኘ ክፍት ሥራ የለም",
    tryAdjustingFilters: "እባክዎን ማጣሪያዎችን፣ ከተማን ወይም የፍለጋ ቃላትን ቀይረው ይሞክሩ።",
    filterJobs: "ሥራዎችን ለይ",
    resetAll: "ሁሉንም አጽዳ",
    allTypes: "ሁሉም ዓይነቶች",
    allExperience: "ሁሉም የልምድ ደረጃዎች",
    allSectors: "ሁሉም ዘርፎች",
    sector: "የሥራ ዘርፍ:",
    showingJobs: "የተረጋገጡ ክፍት ሥራዎች በኢትዮጵያ",
    newestFirst: "አዲስ የወጡ",
    clearFilters: "ሁሉንም ማጣሪያዎች አጽዳ",
    quickApply: "ፈጣን ማመልከቻ",
    exploreMoreOpenings: "ተጨማሪ ክፍት ሥራዎችን ፈልግ",
    interviewScheduled: "ቃለ-ምልልስ ተይዟል",
    assessmentStage: "የክህሎት ምዘና ደረጃ",
    offer: "የቅጥር ጥያቄ ቀርቧል",
    notSelected: "አልተመረጠም",
    billingGateways: "ክፍያ እና እቅዶች",
    // Applications
    myJobApplications: "የሥራ ማመልከቻዎቼ",
    applicationsSubtitle: "የማመልከቻ ሁኔታዎን፣ የቃለ-መጠይቅ ቀጠሮዎችን እና የቅጥር ውጤቶችን በቀጥታ ይከታተሉ።",
    messageRecruiter: "ለቀጣሪው መልእክት ላክ",
    joinInterviewRoom: "የቃለ-መጠይቅ ክፍሉን ተቀላቀሉ",
    applicationId: "የማመልከቻ መለያ ቁጥር",
    // Auth & Navigation
    notifications: "ማሳወቂያዎች",
    unread: "ያልተነበቡ",
    markAllRead: "ሁሉንም እንደተነበበ ምልክት አድርግ",
    noNotifications: "እስካሁን ምንም ማሳወቂያ የለም።",
    signOut: "ውጣ",
    switchToEmployer: "ወደ ቀጣሪ ቀይር",
    switchToEmployee: "ወደ ሥራ ፈላጊ ቀይር",
    switchToAdmin: "ወደ አስተዳዳሪ ቀይር",
    register: "ተመዝገብ",
    welcomeBack: "እንኳን በደህና ተመለሱ",
    signInSubtitle: "ወደ አዝመራ አካውንትዎ ለመግባት መረጃዎን ያስገቡ",
    signInNow: "አሁን ግባ",
    createAccount: "የአዝመራ ጆብስ አካውንት ይፍጠሩ",
    forgotPasswordQuestion: "የይለፍ ቃል ረሱ?",
    noAccountYet: "አካውንት የለዎትም?",
    registerNow: "አሁን ይመዝገቡ",
    alreadyHaveAccount: "ቀደም ሲል አካውንት አለዎት?",
    joinAzmera: "አዝመራ ጆብስን ይቀላቀሉ",
    selectAccountType: "አዝመራ ጆብስን እንዴት መጠቀም ይፈልጋሉ?",
    lookingForJob: "ሥራ እየፈለግሁ ነው",
    hiringTalent: "ባለሙያዎችን እየቀጠርኩ ነው",
    continueBtn: "ቀጥል",
    backToSignIn: "ወደ መግቢያ ተመለስ",
    resetPassword: "የይለፍ ቃል ዳግም አስጀምር",
    // Seeker Views
    totalApplied: "ጠቅላላ ማመልከቻዎች",
    activeCandidacies: "ንቁ ማመልከቻዎች",
    hrScreening: "የHR ማጣሪያ ደረጃ",
    passedQualifications: "መስፈርቱን አልፈዋል",
    actionRequired: "ትኩረት ያስፈልጋል",
    profileStrength: "የመገለጫ ጥንካሬ",
    completeProfile: "መገለጫን ያጠናቅቁ",
    recommendedForYou: "ለእርስዎ የተመረጡ ክፍት ሥራዎች",
    matchesYourSkills: "ከክህሎትዎ ጋር የሚመሳሰሉ",
    seeAll: "ሁሉንም ይመልከቱ",
    savedJobsTitle: "የተቀመጡ ሥራዎች",
    noSavedJobs: "እስካሁን የተቀመጠ ሥራ የለም",
    findMoreJobs: "ተጨማሪ ሥራዎችን ፈልግ",
    noApplicationsFound: "በዚህ ምድብ ውስጥ ማመልከቻ የለም",
    appliedOn: "የተመለከተበት ቀን",
    attachedCv: "የተያያዘ ሲቪ",
    backToVacancies: "ወደ ክፍት ሥራዎች ተመለስ",
    roleOverview: "የሥራው ዝርዝር መግለጫ",
    keyResponsibilities: "ዋና ዋና ኃላፊነቶች",
    applyForPosition: "ለዚህ ሥራ ያመልክቱ",
    applicationSubmitted: "ማመልከቻዎ ቀርቧል",
    monthlyCompensation: "ወርሃዊ ደሞዝ",
    applicationDeadline: "የማመልከቻ ማብቂያ ቀን",
    applicantsSoFar: "እስካሁን ያመለከቱ",
    similarJobs: "ተመሳሳይ ክፍት ሥራዎች",
    aboutMe: "ስለ እኔ",
    workExperience: "የሥራ ልምድ",
    educationCredentials: "ትምህርት እና ማስረጃዎች",
    curriculumVitae: "ሲቪ (Curriculum Vitae)",
    replaceCv: "ሲቪ ይጫኑ / ይቀይሩ",
    addSkill: "ክህሎት ጨምር",
    // Employer Views
    employerDashboardTitle: "የቅጥር አስተዳደር ማዕከል",
    postNewVacancy: "አዲስ ክፍት ሥራ ያውጡ",
    totalActiveJobs: "ንቁ ክፍት ሥራዎች",
    totalApplicants: "ጠቅላላ አመልካቾች",
    interviewsScheduled: "የተያዙ ቃለ-ምልልሶች",
    jobPerformanceOverview: "የሥራ ማስታወቂያዎች አፈጻጸም",
    recentApplications: "የቅርብ ጊዜ የእጩዎች ማመልከቻዎች",
    viewAllApplicants: "ሁሉንም አመልካቾች ይመልከቱ",
    manageVacancies: "ክፍት ሥራዎችን ያስተዳድሩ",
    allStatus: "ሁሉም",
    activeStatus: "ንቁ",
    pausedStatus: "የቆመ",
    closedStatus: "የተዘጋ",
    applicantTracking: "የአመልካቾች ክትትል እና የቅጥር ሂደት",
    pipelineKanban: "የሂደት ሰሌዳ (Kanban)",
    cardsGrid: "በካርድ ዝርዝር",
    talentSourcingTitle: "የባለሙያዎች ፍለጋ እና መረጣ",
    talentPools: "የባለሙያዎች ስብስብ",
    inviteToApply: "እንዲያመለክቱ ይጋብዙ",
    interviewManagementTitle: "የቃለ-ምልልስ አስተዳደር እና ቅንጅት",
    companyProfileTitle: "የድርጅቱ መገለጫ እና የHR ቡድን",
    hrTeam: "የHR ቡድን እና ፈቃዶች",
    billingTitle: "የቀጣሪ ክፍያ እና የክፍያ መንገዶች",
    packagesTab: "የማስታወቂያ ጥቅሎች",
    transactionsTab: "የክፍያ ዝርዝር",
    gatewaysTab: "የኢትዮጵያ ክፍያ መንገዶች",
    // Admin Console
    commandCenterTitle: "የአዝመራ ጆብስ ማዕከላዊ የቁጥጥር ማዕከል",
    commandCenterSubtitle: "የመድረኩ አስተዳደር፣ የሥራ ማስታወቂያዎች ማረጋገጫ፣ የተጠቃሚዎች ቁጥጥር እና የኢትዮጵያ ክፍያዎች (ቴሌብር፣ ንግድ ባንክ፣ M-Pesa)።",
    superuserSession: "ዋና አስተዳዳሪ (Root)",
    totalSettledRevenue: "ጠቅላላ የተሰበሰበ ገቢ",
    activeJobPostings: "ንቁ የሥራ ማስታወቂያዎች",
    employersEnterprises: "ቀጣሪ ድርጅቶች",
    talentPoolLabel: "የባለሙያዎች ቋት",
    moderationKyc: "ማረጋገጫ እና KYC",
    financeGateways: "ፋይናንስ እና ክፍያዎች",
    trustSafety: "ደህንነት እና እምነት",
    telegramBroadcast: "የቴሌግራም ስርጭት",
    jobListingApprovals: "የሥራ ማስታወቂያዎች ማጽደቂያ",
    enterpriseKyc: "የድርጅቶች KYC ማረጋገጫ",
    paymentLedger: "የቴሌብር / CBE / M-Pesa መዝገብ",
    talentPlacements: "የባለሙያ ቅጥር ኮሚሽኖች",
    userGovernance: "የተጠቃሚዎች አስተዳደር እና እገዳ",
    fraudDisputes: "የማጭበርበር ሪፖርቶች እና ቅሬታዎች",
    auditTrail: "የመድረክ ደህንነት ኦዲት መዝገብ",
    telegramSyndication: "የቴሌግራም ቦት ስርጭት",
    jumpToView: "ወደ ገጽ ዝለል:",
    approveListing: "ማስታወቂያ አጽድቅ",
    revokeApproval: "ፈቃድ አንሳ",
    approvedLive: "ጸድቆ በመታየት ላይ",
    pendingVerification: "ማረጋገጫ በመጠባበቅ ላይ",
    viewReceipt: "ደረሰኝ ይመልከቱ",
    viewDocs: "ሰነዶችን ይመልከቱ",
    inspectProfile: "መገለጫ መርምር",
    suspendAccount: "አካውንት አግድ",
    reinstateUser: "ተጠቃሚውን መልስ",
    sanctionEmployer: "ቀጣሪውን ቅጣ",
    dismissReport: "ሪፖርቱን ዝጋ",
    triggerBroadcast: "አሁኑኑ በቴሌግራም አሰራጭ",
    // Landing Extra & Messages
    featuredVacancies: "በኢትዮጵያ የተመረጡ ክፍት ሥራዎች",
    multiRegionalTitle: "በመላው ኢትዮጵያ እና በሀገር ውስጥ ቋንቋዎች",
    multiRegionalDesc: "በአዲስ አበባ (ቦሌ፣ ካዛንቺስ፣ ሰሚት 72)፣ በመቀሌ፣ በሐዋሳ እና በድሬዳዋ በአማርኛ፣ በኦሮምኛ፣ በትግርኛ እና በእንግሊዝኛ ሙሉ አገልግሎት እንሰጣለን።",
    howItWorksTitle: "አዝመራ ጆብስ እንዴት ይሰራል?",
    howItWorksSubtitle: "የተረጋገጡ የኢትዮጵያ ቀጣሪዎችን እና ብቁ ባለሙያዎችን በ3 ቀላል ደረጃዎች ያገናኛል።",
    pricingTitle: "ግልጽ የኢትዮጵያ ክፍያ መንገዶች እና ዋጋዎች",
    pricingSubtitle: "በቴሌብር፣ በኢትዮጵያ ንግድ ባንክ (CBE) ወይም በM-Pesa በብር በቀላሉ ይክፈሉ።",
    messagesTitle: "ቀጥታ መልእክቶች እና ቃለ-ምልልሶች",
    typeMessage: "መልእክትዎን እዚህ ይጻፉ...",
    sendBtn: "ላክ",
    nextStep: "ቀጣይ ደረጃ",
    backBtn: "ተመለስ",
    submitApplication: "ማመልከቻ ላክ",
    withdrawApplication: "ማመልከቻ ሰርዝ",
    confirmInterview: "ቃለ-ምልልስ አረጋግጥ",
    requestReschedule: "ቀጠሮ ይቀየር",
    saveAsDraft: "እንደ ረቂቅ አስቀምጥ",
    editVacancy: "ማስታወቂያ አርትዕ",
    updateVacancy: "ለውጦችን አስቀምጥ",
    compareCandidates: "እጩዎችን አነጻጽር",
    jobAlerts: "የሥራ ማሳወቂያዎች",
    continueWithGoogle: "በGoogle ይቀጥሉ",
    verifyOtp: "የስልክ OTP ያረጋግጡ",
    draftStatus: "ረቂቅ",
    printResume: "ሲቪ በPDF አውርድ / አትም",
    accountSettings: "የአካውንት ቅንብሮች",
    deactivateAccount: "አካውንት አቦዝን",
    switchOrganization: "ድርጅት",
    chooseStandard: "መደበኛውን ይምረጡ (500 ETB)",
    directApplyBadge: "ቀጥታ ፈጣን ማመልከቻ",
    standardPlan: "መደበኛ ማስታወቂያ",
    featuredPlan: "ተለይቶ የቀረበ የሥራ ማስታወቂያ",
    vipPlan: "ሜጋ ብሮድካስት እና ቅጥር",
    mostPopular: "በጣም ተፈላጊ",
    officialCircular: "ይፋዊ የሥራ ማስታወቂያ ሰነድ",
    switchSessionLabel: "ማንነት መቀያየሪያ",
    languagesFluency: "ቋንቋዎች እና ችሎታ",
    expressModeLabel: "በ60 ሰከንድ ፈጣን ቅጽ",
    advancedWordModeLabel: "ዝርዝር የዎርድ ማስታወቂያ እና ToR",
    rolePresetsLabel: "በ1 ጠቅታ ዝግጁ የሥራ ዓይነቶች",
  },
  om: {
    home: "Mana",
    exploreJobs: "Hojiiwwan Barbaadi",
    forEmployers: "Qacartootaaf",
    explore: "Qoradhu",
    pricingPlans: "Gatii fi Karoora",
    howItWorks: "Akkaataa Hojjetu",
    telegramChannel: "Chaanaalii Telegiraamii",
    salaryGuide: "Odeeffannoo Mindaa",
    applications: "Gaaffilee Hojii Koo",
    savedJobs: "Hojiiwwan Qusataman",
    myProfile: "Profaayilii fi CV Koo",
    dashboard: "Daashboordii",
    manageJobs: "Hojiiwwan Bulchi",
    applicants: "Gaafattoota Hojii",
    findTalent: "Ogeessota Barbaadi",
    careerHub: "Wiirtuu Hojii",
    moreTools: "Meeshaalee Dabalataa",
    messages: "Ergaawwan",
    interviews: "Interiviyuuwwan",
    companyProfile: "Profaayilii Dhaabbata",
    adminConsole: "Wiirtuu Bulchiinsaa",
    jobApprovals: "Mirkaneessa Hojii",
    operations: "Hojimaata",
    paymentAudit: "Oodiitii Kaffaltii",
    verifiedEmployers: "Qacartoota Mirkanaa'an",
    talentDirectory: "Galmee Ogeessotaa",
    signIn: "Seeni",
    getStarted: "Jalqabi",
    postJob: "Hojii Maxxansi",
    searchPlaceholder: "Maqaa hojii, dandeettii yookiin dhaabbata…",
    allLocations: "Magaalota Itiyoophiyaa Hunda",
    findJobs: "Hojii Barbaadi",
    applyNow: "Amma Gaafadhu",
    saveJob: "Hojii Qusadhu",
    viewJob: "Hojii Ilaali",
    salary: "Mindaa",
    submitted: "Dhiyaateera",
    underReview: "Sakatta'amu irratti",
    shortlisted: "Filatameera",
    interview: "Interiviyuu",
    assessment: "Madaallii Dandeettii",
    offerExtended: "Waliigalteen Dhiyaateera",
    hired: "Qacarameera",
    accepted: "Qacarameera",
    rejected: "Hin filatamne",
    typeHere: "Asitti barreessi…",
    coverLetter: "Xalayaa Iyyannoo",
    submit: "Galchi",
    cancel: "Dhiisi",
    save: "Qusadhu",
    saved: "Qusatameera",
    edit: "Gulaali",
    skills: "Dandeettiwwan",
    experience: "Muuxannoo Hojii",
    education: "Sadarkaa Barnootaa",
    about: "Waa'ee Dhaabbataa",
    contact: "Teessoo Quunnamtii",
    fullTime: "Yeroo Guutuu",
    partTime: "Yeroo Murtaa'aa",
    contract: "Waliigalteen",
    remote: "Fageenya Irraa",
    hybrid: "Makaa (Hybrid)",
    onSite: "Waajjira Keessatti",
    welcome: "Baga Nagaan Dhuftan",
    tagline: "HOJII KEESSATTI HIRIYYAA KEESSAN AMANAMAA",
    entryLevel: "Sadarkaa Jalqabaa",
    midLevel: "Sadarkaa Giddu-galeessaa",
    seniorLevel: "Sadarkaa Olaanaa",
    schedule: "Interiviyuu Qindeessi",
    shortlist: "Tarree Filatamtootaa",
    reject: "Kuffisi",
    viewProfile: "Profaayilii Ilaali",
    downloadCV: "CV Buufadhu",
    publishJob: "Hojii Maxxansi",
    previewJob: "Dursii Ilaali",
    jobTitle: "Gosa Hojii",
    category: "Damee Hojii",
    description: "Ibsa Bal'aa Hojii",
    responsibilities: "Itti-gaafatamummaa",
    qualifications: "Ulaagaalee Barbaadaman",
    deadline: "Guyyaa Xumuraa",
    currency: "Birrii (ETB)",
    verifiedEmployer: "Qacaraa Mirkanaa'e",
    jobSeeker: "Hojii Barbaadaa",
    employer: "Dhaabbata Qacaraa",
    administrator: "Bulchaa Sirnaa",
    activeSession: "Akkaawuntii Hojjetu",
    // Landing & Hero
    heroBadge: "PLATFOORMIIN HOJII QAXALEE 2026 • ITIYOOPHIYAA",
    heroTitlePart1: "Hojii Abjuu Keessanii",
    heroTitlePart2: "Itiyoophiyaa Keessatti Argadhaa",
    heroSubtitle: "Dhaabbilee gurguddoo hunda irraa carraawwan mirkanaa'an kumaatamaan lakkaa'aman mindaa Birrii ifa ta'een argadhaa.",
    heroSearchPlaceholder: "Maqaa hojii ykn jecha ijoo",
    heroLocationPlaceholder: "Magaalaa ykn fageenya irraa",
    allCategories: "Kutaalee Hunda",
    searchJobs: "Hojiiwwan Barbaadi",
    popular: "Jaallatamo:",
    activeJobs: "Hojiiwwan Hojjetan",
    companies: "Dhaabbilee Qacartootaa",
    jobSeekersCount: "Hojii Barbaaddota",
    statVerifiedJobs: "Hojiiwwan Mirkanaa'an",
    statEmployers: "Dhaabbilee Qacartootaa",
    statTelegram: "Miseensota Telegiraamii",
    statMatchRate: "Milkaa'ina Qacarii",
    successRate: "Milkaa'ina Qacarii",
    trustedBy: "DHAABBILEE GURGUDDOO ITIYOOPHIYAA FI DEEGGARTTOOTA IDIL-ADDUNYAATIIN KAN AMANAME",
    recruitmentAdvantageTitle: "Maaliif Qacartonni fi Ogeessonni Azmeraa Filatu?",
    recruitmentAdvantageSubtitle: "Beeksisa sobaa dhabamsiisuuf, sakatta'a ariifachiisaa fi mindaa 100% ifa ta'e dhiyeessuuf kan tolfame.",
    modernRecruitmentStandard: "ULAAGAA QACARII AMMAYYAA",
    directScreeningTitle: "Sakatta'a Ariifachiisaa fi Iyyannoo Kallattii",
    directScreeningDesc: `Iyyannoo Telegiraamii (${AZMERA_TELEGRAM_HANDLE}) hordofuun sa'aatii 48 keessatti dursitoota qacarii wajjin wal qunnamaa.`,
    zeroAgencyFee: "Kaffaltii tajaajilaa homaa malee • Sakatta'a bilbilaa ariifachiisaa",
    viewFastTrack: "Carraawwan Iyyannoo Ariifachiisaa",
    salaryTransparencyTitle: "Mindaa Birrii 100% Ifa Ta'e Mirkanaa'e",
    salaryTransparencyDesc: "Beeksisni hundi mindaa ji'aa ifa ta'e agarsiisa. Mindaa dhokate ykn odeeffannoo dogoggorsaa hin jiru.",
    wordCircularTitle: "Beeksisa Hojii Qindaa'aa & PDF",
    wordCircularDesc: "Qacartonni ibsa guutuu, itti-gaafatamummaa, gabateewwan fi PDF buufamu maxxansu.",
    downloadToR: "Qajeelfama Hojii (ToR) Buufadhu",
    applyTelegram: "Telegiraamiin Gaafadhu",
    postJobNavy: "Hojii Maxxansi",
    verifiedOnly: "100% KAN MIRKANAA'E",
    jobMatchDesc: "Finfinnee, Maqalee, Hawaasaa fi guutuu Itiyoophiyaa keessatti carraawwan hojii wajjin dafaa wal qunnamaa.",
    popularCategoriesTitle: "Kutaalee Hojii Jaallatamo",
    popularCategoriesSubtitle: "Dameelee diinagdee fi guddinaa Itiyoophiyaa keessatti carraawwan jiran qoradhaa.",
    latestOpportunities: "Carraawwan Hojii Haaraa Mirkanaa'an",
    viewDetails: "Bal'ina Ilaali",
    apply: "Amma Gaafadhu",
    telegramBannerTitle: "Hawaasa Hojii Telegiraamii Isa Guddaa Itiyoophiyaa Dabalamaa",
    telegramBannerDesc: "Beeksisa hojii haaraa, waamicha interiviyuu fi odeeffannoo mindaa kallattiin bilbila keessan irratti argadhaa.",
    joinTelegramBtn: `Chaanaalii ${AZMERA_TELEGRAM_HANDLE} Makamaa`,
    // Search & Filters
    filterBySector: "Kutaadhaan Calali",
    employmentType: "Gosa Qacarii",
    experienceLevel: "Sadarkaa Muuxannoo",
    minMonthlySalary: "Mindaa Xiqqaa Ji'aa (Birrii)",
    sortBy: "Akkaataan Tarreessi",
    latest: "Haaraa",
    highestSalary: "Mindaa Olaanaa",
    minSalary: "Mindaa Xiqqaa (ETB/ji'a)",
    noJobsFound: "Hojiin ulaagaa keessan guutu hin argamne",
    tryAdjustingFilters: "Mee calaltuuwwan, bakka ykn jechoota barbaacha jijjiiraa yaalaa.",
    filterJobs: "Hojiiwwan Calali",
    resetAll: "Hunda Deebisi",
    allTypes: "Gosa Hunda",
    allExperience: "Muuxannoo Hunda",
    allSectors: "Kutaalee Hunda",
    sector: "Kutaa Hojii:",
    showingJobs: "hojiiwwan mirkanaa'an Itiyoophiyaa keessatti",
    newestFirst: "Dursi Haaraa",
    clearFilters: "Calaltuuwwan Hunda Haqi",
    quickApply: "Dursii Gaafadhu",
    exploreMoreOpenings: "Hojiiwwan Dabalataa Barbaadi",
    interviewScheduled: "Interiviyuu Qindaa'eera",
    assessmentStage: "Sadarkaa Madaallii",
    offer: "Dhiyeessiin Kennameera",
    notSelected: "Hin filatamne",
    billingGateways: "Kaffaltii fi Karoora",
    // Applications
    myJobApplications: "Gaaffilee Hojii Koo",
    applicationsSubtitle: "Haala iyyannoo keessanii, sagantaa interiviyuu fi dhiyeessii qacartootaa hordofaa.",
    messageRecruiter: "Qacaraatti Ergaa Ergi",
    joinInterviewRoom: "Kutaa Interiviyuu Seenaa",
    applicationId: "Eenyummeessaa Iyyannoo",
    // Auth & Navigation
    notifications: "Beeksisawwan",
    unread: "hin dubbifamne",
    markAllRead: "Hunda akka dubbifameetti mallatteessi",
    noNotifications: "Ammatti beeksisni hin jiru.",
    signOut: "Ba'i",
    switchToEmployer: "Gara Qacaraatti Jijjiiri",
    switchToEmployee: "Gara Hojii Barbaadaatti Jijjiiri",
    switchToAdmin: "Gara Bulchaatti Jijjiiri",
    register: "Galmaa'i",
    welcomeBack: "Baga Nagaan Deebitan",
    signInSubtitle: "Akkaawuntii Azmeraa keessan seenuuf odeeffannoo galchaa",
    signInNow: "Amma Seeni",
    createAccount: "Akkaawuntii Azmera Jobs Uumi",
    forgotPasswordQuestion: "Jecha icciitii dagattanii?",
    noAccountYet: "Akkaawuntii hin qabdanii?",
    registerNow: "Amma Galmaa'aa",
    alreadyHaveAccount: "Duraan akkaawuntii qabduu?",
    joinAzmera: "Azmera Jobs Dabalamaa",
    selectAccountType: "Azmera Jobs akkamitti fayyadamuu karoorsitu?",
    lookingForJob: "Hojii barbaadaa jira",
    hiringTalent: "Ogeessota qacaraa jira",
    continueBtn: "Itti Fufi",
    backToSignIn: "Gara Seensaatti Deebi'i",
    resetPassword: "Jecha Icciitii Haaromsi",
    // Seeker Views
    totalApplied: "Waliigala Iyyannoo",
    activeCandidacies: "Iyyannoowwan hojjetan",
    hrScreening: "Sadarkaa calallii HR",
    passedQualifications: "Ulaagaa darbeera",
    actionRequired: "Tarkaanfii barbaada",
    profileStrength: "Cimina Profaayilii",
    completeProfile: "Profaayilii Guuti",
    recommendedForYou: "Hojiiwwan Isiniif Filataman",
    matchesYourSkills: "Dandeettii keessan waliin wal sima",
    seeAll: "Hunda Ilaali",
    savedJobsTitle: "Hojiiwwan Qusataman",
    noSavedJobs: "Ammatti hojiin qusatame hin jiru",
    findMoreJobs: "Hojiiwwan Dabalataa Barbaadi",
    noApplicationsFound: "Ramaddii kana keessa iyyannoon hin jiru",
    appliedOn: "Guyyaa itti iyyatame",
    attachedCv: "CV itti maxxanfame",
    backToVacancies: "Gara Hojiiwwaniitti Deebi'i",
    roleOverview: "Ibsa Bal'aa Hojii",
    keyResponsibilities: "Itti-gaafatamummaa Ijoo",
    applyForPosition: "Hojii Kanaaf Iyyadhu",
    applicationSubmitted: "Iyyannoon Dhiyaateera",
    monthlyCompensation: "Mindaa Ji'aa",
    applicationDeadline: "Guyyaa Xumuraa",
    applicantsSoFar: "Iyyattoota Hanga Ammaa",
    similarJobs: "Hojiiwwan Walfakkaatan",
    aboutMe: "Waa'ee Koo",
    workExperience: "Muuxannoo Hojii",
    educationCredentials: "Barnootaa fi Ragaawwan",
    curriculumVitae: "CV (Curriculum Vitae)",
    replaceCv: "CV Ol-kaa'i / Jijjiiri",
    addSkill: "Dandeettii Dabali",
    // Employer Views
    employerDashboardTitle: "Wiirtuu Ajaja Qacarii",
    postNewVacancy: "Hojii Haaraa Maxxansi",
    totalActiveJobs: "Hojiiwwan Hojjetan",
    totalApplicants: "Waliigala Iyyattootaa",
    interviewsScheduled: "Interiviyuuwwan Qindaa'an",
    jobPerformanceOverview: "Raawwii Beeksisa Hojii",
    recentApplications: "Iyyannoowwan Dhihoo",
    viewAllApplicants: "Iyyattoota Hunda Ilaali",
    manageVacancies: "Hojiiwwan Bulchi",
    allStatus: "Hunda",
    activeStatus: "Hojjetaa",
    pausedStatus: "Dhaabbate",
    closedStatus: "Cufame",
    applicantTracking: "Hordoffii Iyyattootaa fi Adeemsa Qacarii",
    pipelineKanban: "Gabatee Adeemsaa (Kanban)",
    cardsGrid: "Tarree Kaardii",
    talentSourcingTitle: "Barbaacha fi Filannoo Ogeessotaa",
    talentPools: "Kuusaa Ogeessotaa",
    inviteToApply: "Akka Iyyatan Afeeri",
    interviewManagementTitle: "Bulchiinsa fi Qindoomina Interiviyuu",
    companyProfileTitle: "Profaayilii Dhaabbataa fi Garee HR",
    hrTeam: "Garee HR fi Hayyamoota",
    billingTitle: "Kaffaltii Qacaraa fi Karaalee Kaffaltii",
    packagesTab: "Paakeejiiwwan Hojii",
    transactionsTab: "Galmee Kaffaltii",
    gatewaysTab: "Karaalee Kaffaltii Itiyoophiyaa",
    // Admin Console
    commandCenterTitle: "Wiirtuu Ajaja Giddu-galeessaa Azmera Jobs",
    commandCenterSubtitle: "Bulchiinsa sirnaa, mirkaneessa beeksisa hojii, too'annoo fayyadamtootaa fi kaffaltiiwwan Itiyoophiyaa (Telebirr, CBE Bank, M-Pesa).",
    superuserSession: "Bulchaa Olaanaa (Root)",
    totalSettledRevenue: "Galii Waliigalaa Mirkanaa'e",
    activeJobPostings: "Beeksisa Hojii Hojjetan",
    employersEnterprises: "Qacartoota fi Dhaabbilee",
    talentPoolLabel: "Kuusaa Ogeessotaa",
    moderationKyc: "Mirkaneessaa fi KYC",
    financeGateways: "Faayinaansii fi Kaffaltii",
    trustSafety: "Amantaa fi Nageenya",
    telegramBroadcast: "Tamsaasa Telegiraamii",
    jobListingApprovals: "Mirkaneessa Beeksisa Hojii",
    enterpriseKyc: "Mirkaneessa KYC Dhaabbilee",
    paymentLedger: "Galmee Telebirr / CBE / M-Pesa",
    talentPlacements: "Koomishinii Qacarii Ogeessotaa",
    userGovernance: "Bulchiinsa Fayyadamtootaa",
    fraudDisputes: "Gabaasa Gowwoomsaa fi Falmii",
    auditTrail: "Galmee Odiitii Nageenya Sirnaa",
    telegramSyndication: "Tamsaasa Bootii Telegiraamii",
    jumpToView: "Gara Fuulaatti Utaali:",
    approveListing: "Beeksisa Mirkaneessi",
    revokeApproval: "Mirkaneessa Haqi",
    approvedLive: "Mirkanaa'ee Mul'ataa Jira",
    pendingVerification: "Mirkaneessa Eegaa Jira",
    viewReceipt: "Nagahee Ilaali",
    viewDocs: "Sanadoota Ilaali",
    inspectProfile: "Profaayilii Qoradhu",
    suspendAccount: "Akkaawuntii Dhorki",
    reinstateUser: "Fayyadamaa Deebisi",
    sanctionEmployer: "Qacaraa Adabi",
    dismissReport: "Gabaasa Cufi",
    triggerBroadcast: "Amma Telegiraamiin Tamsaasi",
    // Landing Extra & Messages
    featuredVacancies: "Hojiiwwan Filatamoo Itiyoophiyaa Keessaa",
    multiRegionalTitle: "Tajaajila Naannolee Hundaa fi Afaanota Biyya Keessaa",
    multiRegionalDesc: "Finfinnee, Maqalee, Hawaasaa fi Dirre Dhawaa keessatti deeggarsa guutuu Afaan Ingilizii, Amaariffaa, Afaan Oromoo fi Tigriffaan tajaajilla.",
    howItWorksTitle: "Azmera Jobs Akkamitti Hojjeta?",
    howItWorksSubtitle: "Qacartoota mirkanaa'an fi ogeessota gahumsa qaban tarkaanfii 3 salphaan wal qunnamsiisa.",
    pricingTitle: "Karaalee Kaffaltii Itiyoophiyaa fi Gatii Ifa Ta'e",
    pricingSubtitle: "Telebirr, Baankii Daldalaa Itiyoophiyaa (CBE), ykn M-Pesa fayyadamuun Birriin kaffalaa.",
    messagesTitle: "Ergaawwan Kallattii fi Interiviyuu",
    typeMessage: "Ergaa keessan asitti barreessaa...",
    sendBtn: "Ergi",
    nextStep: "Tarkaanfii Itti Aanu",
    backBtn: "Duubatti",
    submitApplication: "Iyyannoo Galchi",
    withdrawApplication: "Iyyannoo Haqi",
    confirmInterview: "Interiviyuu Mirkaneessi",
    requestReschedule: "Yeroo Jijjiiri",
    saveAsDraft: "Akka Wixinii Qusadhu",
    editVacancy: "Beeksisa Gulaali",
    updateVacancy: "Jijjiirama Ol-kaa'i",
    compareCandidates: "Kaadhimamtoota Madaali",
    jobAlerts: "Beeksisa Hojii Haaraa",
    continueWithGoogle: "Google tiin Itti Fufi",
    verifyOtp: "OTP Bilbilaa Mirkaneessi",
    draftStatus: "Wixinii",
    printResume: "CV PDF Buufadhu / Maxxansi",
    accountSettings: "Qindaa'ina Akkaawuntii",
    deactivateAccount: "Akkaawuntii Dhaabi",
    switchOrganization: "Dhaabbata",
    chooseStandard: "Idilee Filadhu (500 ETB)",
    directApplyBadge: "Iyyannoo Kallattii Ariifachiisaa",
    standardPlan: "Beeksisa Idilee",
    featuredPlan: "Beeksisa Hojii Filatamaa",
    vipPlan: "Tamsaasa Bal'aa fi Qacarii",
    mostPopular: "Baay'ee Jaallatamaa",
    officialCircular: "Beeksisa Hojii Idilee",
    switchSessionLabel: "Eenyummaa Jijjiiri",
    languagesFluency: "Afaanotaa fi Dandeettii",
    expressModeLabel: "Haala Ariifachiisaa Sekondii 60",
    advancedWordModeLabel: "Beeksisa Bal'aa Word fi ToR",
    rolePresetsLabel: "Filannoo Hojii Qophii",
  },
  ti: {
    home: "መበገሲ",
    exploreJobs: "ስራሓት ፈልይ",
    forEmployers: "ንቀጠርቲ",
    explore: "ድህሰስ",
    pricingPlans: "ዋጋን መደባትን",
    howItWorks: "ከመይ ይሰርሕ",
    telegramChannel: "ቻነል ቴሌግራም",
    salaryGuide: "ሓበሬታ ደሞዝ",
    applications: "ማመልከቻታተይ",
    savedJobs: "ዝተዓቀቡ ስራሓት",
    myProfile: "ፕሮፋይለይን ሲቪይን",
    dashboard: "ዳሽቦርድ",
    manageJobs: "ስራሓት ምምሕዳር",
    applicants: "ሕቶ ቀረብቲ",
    findTalent: "ሰብ ሞያታት ፈልይ",
    careerHub: "ማእከል ስራሕ",
    moreTools: "ተወሳኺ መሳርሒታት",
    messages: "መልእኽትታት",
    interviews: "ቃለ-መሕትቶታት",
    companyProfile: "ፕሮፋይል ትካል",
    adminConsole: "ማእከል ኣመሓዳሪ",
    jobApprovals: "ምጽዳቕ ስራሕ",
    operations: "ስርሒታት",
    paymentAudit: "ኦዲት ክፍሊት",
    verifiedEmployers: "ዝተረጋገጹ ቀጠርቲ",
    talentDirectory: "መውጽኢ ሰብ ሞያ",
    signIn: "እቶ",
    getStarted: "ጀምር",
    postJob: "ክፉት ስራሕ ኣውጽእ",
    searchPlaceholder: "ኣርእስቲ ስራሕ፣ ክእለት ወይ ትካል…",
    allLocations: "ኩሎም ከተማታት ኢትዮጵያ",
    findJobs: "ስራሕ ፈልይ",
    applyNow: "ሕጂ ሕተት",
    saveJob: "ስራሕ ዓቅብ",
    viewJob: "ስራሕ ርኣይ",
    salary: "ደሞዝ",
    submitted: "ቀሪቡ",
    underReview: "ኣብ ምምርማር",
    shortlisted: "ተሓርዩ",
    interview: "ቃለ-መሕትቶ",
    assessment: "ምዘና ክእለት",
    offerExtended: "ሕቶ ቅጥሪ ቀሪቡ",
    hired: "ተቐጢሩ",
    accepted: "ተቐጢሩ",
    rejected: "ኣይተሓረየን",
    typeHere: "ኣብዚ ጽሓፉ…",
    coverLetter: "ደብዳቤ መሸፈኒ",
    submit: "ኣቅርብ",
    cancel: "ሰርዝ",
    save: "ዓቅብ",
    saved: "ተዓቂቡ",
    edit: "ኣርም",
    skills: "ክእለታት",
    experience: "ተመኩሮ ስራሕ",
    education: "ደረጃ ትምህርቲ",
    about: "ብዛዕባ ትካል",
    contact: "ኣድራሻ",
    fullTime: "ምሉእ ግዜ",
    partTime: "ክፋል ግዜ",
    contract: "ብኮንትራት",
    remote: "ካብ ርሑቕ ዝስራሕ",
    hybrid: "ሕዙዝ (ድብልቅ)",
    onSite: "ኣብ ቢሮ",
    welcome: "እንቋዕ ብደሓን መጻእኹም",
    tagline: "ኣብ ስራሕ እሙን መሻርኽትኹም",
    entryLevel: "ጀማሪ ሰብ ሞያ",
    midLevel: "ማእኸላይ ሰብ ሞያ",
    seniorLevel: "ላዕለዋይ ሰብ ሞያ",
    schedule: "ቃለ-መሕትቶ ምምቻእ",
    shortlist: "ናብ ሕሩያት ኣእቱ",
    reject: "ውድቂ ግበር",
    viewProfile: "ፕሮፋይል ርኣይ",
    downloadCV: "ሲቪ ኣውርድ",
    publishJob: "ስራሕ ኣውጽእ",
    previewJob: "ቅድመ ርእየት",
    jobTitle: "ዓይነት ስራሕ",
    category: "ዓውዲ ስራሕ",
    description: "ዝርዝር መግለጺ ስራሕ",
    responsibilities: "ሓላፍነታት",
    qualifications: "ተደለይቲ ብቕዓታት",
    deadline: "መወዳእታ ዕለት",
    currency: "ብር (ETB)",
    verifiedEmployer: "ዝተረጋገጸ ቀጣሪ",
    jobSeeker: "ስራሕ ደላይ",
    employer: "ቀጣሪ ትካል",
    administrator: "ሲስተም ኣመሓዳሪ",
    activeSession: "ንጡፍ ኣካውንት",
    // Landing & Hero
    heroBadge: "ቀዳማይ ናይ ስራሕ መድረኽ 2026 • ኢትዮጵያ",
    heroTitlePart1: "ናይ ሕልምኹም ስራሕ",
    heroTitlePart2: "ኣብ ኢትዮጵያ ርከቡ",
    heroSubtitle: "ካብ ኩሎም ዓውድታት ስራሕ ካብ ዝተረጋገጹ ዓበይቲ ትካላት ብኣሽሓት ዝቑጸሩ ክፉታት ስራሓት ብግሉጽ ደሞዝ ብር ርከቡ።",
    heroSearchPlaceholder: "ዓይነት ስራሕ ወይ ክእለት",
    heroLocationPlaceholder: "ከተማ ወይ ካብ ርሑቕ",
    allCategories: "ኩሎም ዓውድታት",
    searchJobs: "ስራሓት ፈልይ",
    popular: "ተደለይቲ:",
    activeJobs: "ንጡፋት ስራሓት",
    companies: "ቀጠርቲ ትካላት",
    jobSeekersCount: "ስራሕ ደለይቲ",
    statVerifiedJobs: "ዝተረጋገጹ ስራሓት",
    statEmployers: "ቀጠርቲ ትካላት",
    statTelegram: "ኣባላት ቴሌግራም",
    statMatchRate: "ደረጃ ዓወት ቅጥሪ",
    successRate: "ደረጃ ዓወት ቅጥሪ",
    trustedBy: "ብቐዳሞት ትካላት ኢትዮጵያን ዓለም-ለኸ መሻርኽትን ዝተኣመነ",
    recruitmentAdvantageTitle: "ቀጠርትን ሰብ ሞያን ስለምንታይ ንኣዝመራ ይመርጹ?",
    recruitmentAdvantageSubtitle: "ናይ ሓሶት ምልክታታት ንምውጋድ፣ ቅልጡፍ ምምራጽ ሕጹያትን 100% ግሉጽነት ደሞዝ ንምርግጋጽ ዝተዳለወ።",
    modernRecruitmentStandard: "ዘመናዊ መዐቀኒ ቅጥሪ",
    directScreeningTitle: "ቅልጡፍ ምጽራይን ቀጥታዊ ማመልከቻን",
    directScreeningDesc: `ብቐጥታ ብቴሌግራም (${AZMERA_TELEGRAM_HANDLE}) ብምምልካት ወይ ብምክትታል ኣብ ውሽጢ 48 ሰዓታት ምስ ቀጠርቲ ተራኸቡ።`,
    zeroAgencyFee: "ንደለይቲ ስራሕ ዝኾነ ክፍሊት የለን • ቅልጡፍ ናይ ቴሌፎን ምጽራይ",
    viewFastTrack: "ናይ ቀጥታዊ ማመልከቻ ዕድላት",
    salaryTransparencyTitle: "100% ዝተረጋገጸ ግሉጽነት ደሞዝ ብር",
    salaryTransparencyDesc: "ኩሉ ምልክታ ስራሕ ግሉጽ ናይ ወርሒ ደሞዝ ብብር የካትት። ሕቡእ ደሞዝ የለን።",
    wordCircularTitle: "ምሉእ ዝርዝር ዘለዎም ናይ ስራሕ ምልክታታት",
    wordCircularDesc: "ቀጠርቲ ዝርዝር ሓበሬታ፣ ሓላፍነታት፣ ሰሌዳታትን ዝወርድ ፒዲኤፍ ምልክታታትን የውጽኡ።",
    downloadToR: "ዝርዝር መምርሒ ስራሕ (ToR) ኣውርድ",
    applyTelegram: "ብቴሌግራም ሕተት",
    postJobNavy: "ክፉት ስራሕ ኣውጽእ",
    verifiedOnly: "100% ዝተረጋገጸ",
    jobMatchDesc: "ኣብ ኣዲስ ኣበባ፣ መቐለ፣ ሃዋሳን መላእ ኢትዮጵያን ዘለዉ ክፉታት ስራሓት ብቕልጡፍ ርከቡ።",
    popularCategoriesTitle: "ተደለይቲ ዓውድታት ስራሕ",
    popularCategoriesSubtitle: "ኣብ ቀንዲ ናይ ኢትዮጵያ ናይ ቁጠባን ዕቤትን ዓውድታት ዘለዉ ክፉታት ቦታታት ድህሰሱ።",
    latestOpportunities: "ሓደሽቲ ዝተረጋገጹ ናይ ስራሕ ዕድላት",
    viewDetails: "ዝርዝር ርኣይ",
    apply: "ሕጂ ሕተት",
    telegramBannerTitle: "ኣብ ቴሌግራም ዝዓበየ ማሕበረሰብ ስራሕ ኢትዮጵያ ተጸንበሩ",
    telegramBannerDesc: "ሓደሽቲ ናይ ስራሕ ምልክታታት፣ ጻውዒት ቃለ-መሕትቶን ሓበሬታ ደሞዝን ብቐጥታ ኣብ ተንቀሳቓሲ ስልክኹም ርከቡ።",
    joinTelegramBtn: `ኣብ ቴሌግራም ${AZMERA_TELEGRAM_HANDLE} ተጸንበሩ`,
    // Search & Filters
    filterBySector: "ብዓውዲ ስራሕ ፍለይ",
    employmentType: "ዓይነት ቅጥሪ",
    experienceLevel: "ደረጃ ተመኩሮ",
    minMonthlySalary: "ዝተሓተ ወርሓዊ ደሞዝ (ብር)",
    sortBy: "ቅደም ተኸተል",
    latest: "ሓዲሽ",
    highestSalary: "ዝለዓለ ደሞዝ",
    minSalary: "ዝወሓደ ደሞዝ (ETB/ወርሒ)",
    noJobsFound: "ምስ መምረጺኹም ዝሰማማዕ ስራሕ ኣይተረኽበን",
    tryAdjustingFilters: "በጃኹም መምረጺታት፣ ከተማ ወይ ቃላት ምድላይ ቀይርኩም ፈትኑ።",
    filterJobs: "ስራሓት ፍለይ",
    resetAll: "ኩሉ ኣጽሪ",
    allTypes: "ኩሎም ዓይነታት",
    allExperience: "ኩሉ ተመኩሮ",
    allSectors: "ኩሎም ዓውድታት",
    sector: "ዓውዲ ስራሕ:",
    showingJobs: "ዝተረጋገጹ ክፉታት ስራሓት ኣብ ኢትዮጵያ",
    newestFirst: "ቀዳምነት ሓደሽቲ",
    clearFilters: "ኩሎም መምረጺታት ኣጽሪ",
    quickApply: "ቅልጡፍ ምምልካት",
    exploreMoreOpenings: "ተወሳኺ ክፉታት ስራሕ ድለዩ",
    interviewScheduled: "ቃለ-መሕትቶ ተታሒዙ",
    assessmentStage: "ደረጃ ምዘና",
    offer: "ሕቶ ቅጥሪ ቀሪቡ",
    notSelected: "ኣይተሓረየን",
    billingGateways: "ክፍሊትን መደባትን",
    // Applications
    myJobApplications: "ማመልከቻታተይ",
    applicationsSubtitle: "ኩነታት ማመልከቻኹም፣ ቀጠሮ ቃለ-መሕትቶን ውጽኢት ቅጥሪን ብቐጥታ ተኸታተሉ።",
    messageRecruiter: "ንቀጣሪ መልእኽቲ ስደድ",
    joinInterviewRoom: "ክፍሊ ቃለ-መሕትቶ እተዉ",
    applicationId: "መለለዪ ማመልከቻ",
    // Auth & Navigation
    notifications: "መፍለጢታት",
    unread: "ዘይተነበበ",
    markAllRead: "ኩሉ ከም ዝተነበበ ምልክት ግበር",
    noNotifications: "ክሳብ ሕጂ መፍለጢ የለን።",
    signOut: "ውጻእ",
    switchToEmployer: "ናብ ቀጣሪ ቀይር",
    switchToEmployee: "ናብ ደላይ ስራሕ ቀይር",
    switchToAdmin: "ናብ ኣመሓዳሪ ቀይር",
    register: "ተመዝገብ",
    welcomeBack: "እንቋዕ ብደሓን ተመለስኩም",
    signInSubtitle: "ናብ ኣዝመራ ኣካውንትኹም ንምእታው መረዳእታኹም የእትዉ",
    signInNow: "ሕጂ እቶ",
    createAccount: "ናይ ኣዝመራ ጆብስ ኣካውንት ፍጠሩ",
    forgotPasswordQuestion: "መሕለፊ ቃል ረሲዕኩም?",
    noAccountYet: "ኣካውንት የብልኩምን?",
    registerNow: "ሕጂ ተመዝገቡ",
    alreadyHaveAccount: "ቅድሚ ሕጂ ኣካውንት ኣለኩም?",
    joinAzmera: "ኣዝመራ ጆብስ ተጸንበሩ",
    selectAccountType: "ንኣዝመራ ጆብስ ከመይ ክትጥቀሙሉ ትደልዩ?",
    lookingForJob: "ስራሕ እየ ዝደሊ ዘለኹ",
    hiringTalent: "ሰብ ሞያታት እየ ዝቐጽር ዘለኹ",
    continueBtn: "ቀጽል",
    backToSignIn: "ናብ መእተዊ ተመለስ",
    resetPassword: "መሕለፊ ቃል ዳግም ኣጀምር",
    // Seeker Views
    totalApplied: "ጠቕላላ ማመልከቻታት",
    activeCandidacies: "ንጡፋት ማመልከቻታት",
    hrScreening: "ደረጃ ምጽራይ HR",
    passedQualifications: "መስፈርቲ ሓሊፉ",
    actionRequired: "ተግባር የድሊ",
    profileStrength: "ጥንካረ ፕሮፋይል",
    completeProfile: "ፕሮፋይል ምሉእ ግበር",
    recommendedForYou: "ንዓኹም ዝተመረጹ ክፉታት ስራሓት",
    matchesYourSkills: "ምስ ክእለትኩም ዝሰማማዕ",
    seeAll: "ኩሉ ርኣይ",
    savedJobsTitle: "ዝተዓቀቡ ስራሓት",
    noSavedJobs: "ክሳብ ሕጂ ዝተዓቀበ ስራሕ የለን",
    findMoreJobs: "ተወሳኺ ስራሓት ድለይ",
    noApplicationsFound: "ኣብዚ ምድብ ማመልከቻ የለን",
    appliedOn: "ዝተመልከተሉ ዕለት",
    attachedCv: "ዝተተሓሓዘ ሲቪ",
    backToVacancies: "ናብ ክፉታት ስራሓት ተመለስ",
    roleOverview: "ዝርዝር መግለጺ ስራሕ",
    keyResponsibilities: "ቀንዲ ሓላፍነታት",
    applyForPosition: "ነዚ ስራሕ ኣመልክት",
    applicationSubmitted: "ማመልከቻ ቀሪቡ",
    monthlyCompensation: "ወርሓዊ ደሞዝ",
    applicationDeadline: "መወዳእታ ዕለት ማመልከቻ",
    applicantsSoFar: "ክሳብ ሕጂ ዘመልከቱ",
    similarJobs: "ተመሳሰልቲ ስራሓት",
    aboutMe: "ብዛዕባይ",
    workExperience: "ተመኩሮ ስራሕ",
    educationCredentials: "ትምህርትን መረጋገጺታትን",
    curriculumVitae: "ሲቪ (Curriculum Vitae)",
    replaceCv: "ሲቪ ጽዓን / ቀይር",
    addSkill: "ክእለት ወስኽ",
    // Employer Views
    employerDashboardTitle: "ማእከል ምምሕዳር ቅጥሪ",
    postNewVacancy: "ሓዲሽ ክፉት ስራሕ ኣውጽእ",
    totalActiveJobs: "ንጡፋት ክፉታት ስራሓት",
    totalApplicants: "ጠቕላላ ሕቶ ቀረብቲ",
    interviewsScheduled: "ዝተታሕዙ ቃለ-መሕትቶታት",
    jobPerformanceOverview: "ኣፈጻጽማ ምልክታታት ስራሕ",
    recentApplications: "ሓደሽቲ ማመልከቻታት ሕጹያት",
    viewAllApplicants: "ኩሎም ኣመልከትቲ ርኣይ",
    manageVacancies: "ክፉታት ስራሓት ኣመሓድር",
    allStatus: "ኩሉ",
    activeStatus: "ንጡፍ",
    pausedStatus: "ዝደው በለ",
    closedStatus: "ዝተዓጽወ",
    applicantTracking: "ክትትል ኣመልከትትን መስርሕ ቅጥሪን",
    pipelineKanban: "ሰሌዳ መስርሕ (Kanban)",
    cardsGrid: "ዝርዝር ካርድ",
    talentSourcingTitle: "ምድላይን ምምራጽን ሰብ ሞያ",
    talentPools: "እኩብ ሰብ ሞያ",
    inviteToApply: "ንክመልክቱ ዓድም",
    interviewManagementTitle: "ምምሕዳርን ምውህሃድን ቃለ-መሕትቶ",
    companyProfileTitle: "ፕሮፋይል ትካልን ጉጅለ HRን",
    hrTeam: "ጉጅለ HRን ፈቓዳትን",
    billingTitle: "ክፍሊት ቀጣሪን መንገድታት ክፍሊትን",
    packagesTab: "ጥቅልታት ምልክታ",
    transactionsTab: "መዝገብ ክፍሊት",
    gatewaysTab: "ናይ ኢትዮጵያ መንገድታት ክፍሊት",
    // Admin Console
    commandCenterTitle: "ማእከላዊ መቆጻጸሪ ኣዝመራ ጆብስ",
    commandCenterSubtitle: "ምምሕዳር መድረኽ፣ ምጽዳቕ ምልክታ ስራሕ፣ ቁጽጽር ተጠቀምትን ክፍሊታት ኢትዮጵያን (ቴሌብር፣ ንግዲ ባንክ፣ M-Pesa)።",
    superuserSession: "ላዕለዋይ ኣመሓዳሪ (Root)",
    totalSettledRevenue: "ጠቕላላ ዝተኣከበ እቶት",
    activeJobPostings: "ንጡፋት ምልክታታት ስራሕ",
    employersEnterprises: "ቀጠርቲ ትካላት",
    talentPoolLabel: "ማሕደር ሰብ ሞያ",
    moderationKyc: "ምጽዳቕን KYCን",
    financeGateways: "ፋይናንስን ክፍሊታትን",
    trustSafety: "እምነትን ድሕንነትን",
    telegramBroadcast: "ዝርግሐ ቴሌግራም",
    jobListingApprovals: "ምጽዳቕ ምልክታ ስራሕ",
    enterpriseKyc: "ምርግጋጽ KYC ትካላት",
    paymentLedger: "መዝገብ ቴሌብር / CBE / M-Pesa",
    talentPlacements: "ኮሚሽን ቅጥሪ ሰብ ሞያ",
    userGovernance: "ምምሕዳር ተጠቀምትን እገዳን",
    fraudDisputes: "ጸብጻብ ምትላልን ክርክርን",
    auditTrail: "መዝገብ ኦዲት ድሕንነት መድረኽ",
    telegramSyndication: "ዝርግሐ ቦት ቴሌግራም",
    jumpToView: "ናብ ገጽ ዝለል:",
    approveListing: "ምልክታ ኣጽድቕ",
    revokeApproval: "ፍቓድ ኣልዕል",
    approvedLive: "ጸዲቑ ኣብ ምርኣይ",
    pendingVerification: "ምርግጋጽ ይጽበ ኣሎ",
    viewReceipt: "ቅብሊት ርኣይ",
    viewDocs: "ሰነዳት ርኣይ",
    inspectProfile: "ፕሮፋይል መርምር",
    suspendAccount: "ኣካውንት ኣግድ",
    reinstateUser: "ተጠቃሚ ምለስ",
    sanctionEmployer: "ንቀጣሪ ቅጻዕ",
    dismissReport: "ጸብጻብ ዕጾ",
    triggerBroadcast: "ሕጂ ብቴሌግራም ዘርግሕ",
    // Landing Extra & Messages
    featuredVacancies: "ኣብ ኢትዮጵያ ዝተመረጹ ክፉታት ስራሓት",
    multiRegionalTitle: "ሽፋን ኩሎም ከባቢታትን ቋንቋታት ሃገርን",
    multiRegionalDesc: "ኣብ ኣዲስ ኣበባ፣ መቐለ፣ ሃዋሳን ድሬዳዋን ብእንግሊዝኛ፣ ኣምሓርኛ፣ ኦሮምኛን ትግርኛን ምሉእ ኣገልግሎት ንህብ።",
    howItWorksTitle: "ኣዝመራ ጆብስ ከመይ ይሰርሕ?",
    howItWorksSubtitle: "ዝተረጋገጹ ቀጠርቲ ኢትዮጵያን ብቑዓት ሰብ ሞያን ብ3 ቀለልቲ ደረጃታት የራኽብ።",
    pricingTitle: "ግሉጻት ናይ ኢትዮጵያ መንገድታት ክፍሊትን ዋጋን",
    pricingSubtitle: "ብቴሌብር፣ ንግዲ ባንክ ኢትዮጵያ (CBE) ወይ M-Pesa ብብር ብቐሊሉ ክፈሉ።",
    messagesTitle: "ቀጥታዊ መልእኽትታትን ቃለ-መሕትቶን",
    typeMessage: "መልእኽትኹም ኣብዚ ጽሓፉ...",
    sendBtn: "ስደድ",
    nextStep: "ቀጻሊ ደረጃ",
    backBtn: "ተመለስ",
    submitApplication: "ማመልከቻ ስደድ",
    withdrawApplication: "ማመልከቻ ሰርዝ",
    confirmInterview: "ቃለ-መሕትቶ ኣረጋግጽ",
    requestReschedule: "ቀጠሮ ቀይር",
    saveAsDraft: "ከም ረቂቕ ዓቅብ",
    editVacancy: "ምልክታ ኣርም",
    updateVacancy: "ለውጥታት ዓቅብ",
    compareCandidates: "ሕጹያት ኣነጻጽር",
    jobAlerts: "መፍለጢታት ስራሕ",
    continueWithGoogle: "ብGoogle ቀጽል",
    verifyOtp: "OTP ስልኪ ኣረጋግጽ",
    draftStatus: "ረቂቕ",
    printResume: "ሲቪ ብPDF ኣውርድ / ሕተም",
    accountSettings: "ቅጥዕታት ኣካውንት",
    deactivateAccount: "ኣካውንት ኣቋርጽ",
    switchOrganization: "ትካል",
    chooseStandard: "መደበኛ ምረጽ (500 ETB)",
    directApplyBadge: "ናባይ ቀጥታ ኣመልክቱ",
    standardPlan: "መደበኛ ምልክታ",
    featuredPlan: "ዝተፈለየ ምልክታ ስራሕ",
    vipPlan: "ሜጋ ብሮድካስትን ቅጥርን",
    mostPopular: "ብዝሒ ዝድለ",
    officialCircular: "ወግዓዊ ምልክታ ስራሕ",
    switchSessionLabel: "መንነት መቀያየሪ",
    languagesFluency: "ቋንቋታትን ብቕዓትን",
    expressModeLabel: "ናይ 60 ሰከንድ ቅልጡፍ ቅጥዒ",
    advancedWordModeLabel: "ዝርዝር ምልክታ Word ከምኡውን ToR",
    rolePresetsLabel: "ብ1 ጠውቂ ዝተዳለዉ ስራሓት",
  },
};

type BaseTranslationKey = TranslationKey;

export const EXTRA_TRANSLATIONS = {
  // Global & Navigation
  languageLabel: { en: "Language", am: "ቋንቋ", om: "Afaan", ti: "ቋንቋ" },
  activeAuthSession: { en: "Active Authenticated Session", am: "ንቁ የገቡበት ክፍለ ጊዜ", om: "Turtii Eeyyamame", ti: "ንጡፍ ዝተረጋገጸ ክፍለ ግዜ" },
  signOutExit: { en: "Sign Out (Session Exit)", am: "ውጣ (ከክፍለ ጊዜ ውጣ)", om: "Ba'i (Turtii Cufi)", ti: "ውጻእ (ካብ ክፍለ ግዜ ውጻእ)" },
  cvSkillsPrivacy: { en: "CV, Skills & Privacy", am: "ሲቪ፣ ክህሎቶች እና ግላዊነት", om: "CV, Ogummaa fi Iccitii", ti: "ሲቪ፣ ክእለትን ግላዊነትን" },
  governanceRoot: { en: "Governance Root", am: "ዋና አስተዳደር", om: "Bulchiinsa Olaanaa", ti: "ዋና ምምሕዳር" },
  azmeraGovConsole: { en: "Azmera Governance Console", am: "የአዝመራ አስተዳደር መቆጣጠሪያ", om: "Koonsoolii Bulchiinsaa Azmera", ti: "መቆጻጸሪ ምምሕዳር ኣዝመራ" },
  seekerWorkspace: { en: "Job Seeker Workspace", am: "የሥራ ፈላጊ መስሪያ ቦታ", om: "Iddoo Hojii Barbaadaa", ti: "መስርሒ ቦታ ደላይ ስራሕ" },
  recruitmentConsole: { en: "Recruitment Console", am: "የቅጥር መቆጣጠሪያ", om: "Koonsoolii Qacarii", ti: "መቆጻጸሪ ቅጥሪ" },
  verifiedRecruiter: { en: "Verified Recruiter", am: "የተረጋገጠ ቀጣሪ", om: "Qacaraa Mirkaneeffame", ti: "ዝተረጋገጸ ቀጣሪ" },
  liveBadge: { en: "Live", am: "ቀጥታ", om: "Kallattii", ti: "ቀጥታ" },
  verifiedBadgeText: { en: "Verified", am: "የተረጋገጠ", om: "Mirkaneeffame", ti: "ዝተረጋገጸ" },
  profilesSuffix: { en: "Profiles", am: "መገለጫዎች", om: "Profaayiloota", ti: "ፕሮፋይላት" },
  etbPayBadge: { en: "ETB Pay", am: "በብር ክፍያ", om: "Kaffaltii ETB", ti: "ክፍሊት ETB" },
  viewBtnLabel: { en: "View", am: "ይመልከቱ", om: "Ilaali", ti: "ርኣይ" },
  // How It Works Modal
  howAzmeraOperates: { en: "How Azmera Jobs Operates", am: "አዝመራ ጆብስ እንዴት እንደሚሰራ", om: "Azmera Jobs Akkamitti Akka Hojjetu", ti: "ኣዝመራ ጆብስ ከመይ ይሰርሕ" },
  howAzmeraSub: { en: "Connecting Talent With Opportunity across Ethiopia", am: "በመላው ኢትዮጵያ ባለሙያዎችን ከሥራ ዕድሎች ጋር ማገናኘት", om: "Itoophiyaa guutuutti ogeessota carraa hojii waliin wal qunnamsiisuu", ti: "ኣብ መላእ ኢትዮጵያ ሰብ ሞያ ምስ ዕድላት ስራሕ ምርኻብ" },
  forSeekersTab: { en: "For Job Seekers", am: "ለሥራ ፈላጊዎች", om: "Barbaaddota Hojiif", ti: "ንደለይቲ ስራሕ" },
  forEmployersTab: { en: "For Employers & Recruiters", am: "ለቀጣሪዎች እና ለHR ባለሙያዎች", om: "Qacartootaa fi HRf", ti: "ንቀጠርትን HRን" },
  seekerStep1Title: { en: "Create Digital Profile & Verified CV", am: "ዲጂታል ፕሮፋይል እና የተረጋገጠ ሲቪ ይፍጠሩ", om: "Profaayila Dijitaalaa fi CV Mirkaneeffame Uumaa", ti: "ዲጂታል ፕሮፋይልን ዝተረጋገጸ ሲቪን ፍጠሩ" },
  seekerStep1Desc: { en: "Build your candidate resume with education, work history, and skills in under 2 minutes.", am: "የትምህርት፣ የሥራ ልምድ እና ክህሎት መረጃዎን ከ2 ደቂቃ በታች ይገንቡ።", om: "Seenaa barnootaa, muuxannoo fi ogummaa keessan daqiiqaa 2 gaditti ijaaraa.", ti: "ትምህርቲ፣ ተመኩሮ ስራሕን ክእለትን ኣብ ትሕቲ 2 ደቒቕ ኣዳልዉ።" },
  seekerStep2Title: { en: "Apply Online or Fast-Track via Telegram", am: "በመስመር ላይ ወይም በቴሌግራም በፍጥነት ያመልክቱ", om: "Tooyannoo ykn Telegiraamiin Saffisaan Iyyadhaa", ti: "ብኢንተርኔት ወይ ብቴሌግራም ብቕልጡፍ ኣመልክቱ" },
  seekerStep2Desc: { en: `Browse verified vacancies with transparent ETB compensation. For priority roles, connect directly with Azmera on Telegram (${AZMERA_TELEGRAM_HANDLE}).`, am: `ግልጽ የብር ደሞዝ ያላቸውን ሥራዎች ያስሱ፤ ለቅድሚያ ሥራዎች በቴሌግራም (${AZMERA_TELEGRAM_HANDLE}) በቀጥታ ይገናኙ።`, om: `Hojii mindaa ETB ifa qabu sakatta'aa; hojii ariifachiisaaf Telegiraamii (${AZMERA_TELEGRAM_HANDLE}) irratti wal qunnamaa.`, ti: `ግሉጽ ደሞዝ ETB ዘለዎም ስራሓት ድለዩ፤ ንህጹጽ ስራሕ ብቴሌግራም (${AZMERA_TELEGRAM_HANDLE}) ተራኸቡ።` },
  seekerStep3Title: { en: "Interview & Immediate Placement", am: "ቃለ መጠይቅ እና ፈጣን ምደባ", om: "Gaaffii fi Deebii fi Qacarii Saffisaa", ti: "ቃለ-መሕትቶን ቅልጡፍ ምደባን" },
  seekerStep3Desc: { en: "Track application progress in real time (Submitted, Review, Shortlisted, Interview, Accepted) and join top teams.", am: "የማመልከቻዎን ሂደት በቀጥታ ይከታተሉ እና ከምርጥ ድርጅቶች ጋር ይቀላቀሉ።", om: "Adeemsa iyyannoo keessanii yeroo dhugaatti hordofaati dhaabbilee ciccimootti makamaa.", ti: "ከይዲ ማመልከቻኹም ብቐጥታ ተኸታተሉ እሞ ምስ ብሉጻት ትካላት ተጸንበሩ።" },
  empStep1Title: { en: "Post Clear, Structured Vacancies", am: "ግልጽ እና የተደራጀ የሥራ ማስታወቂያ ይለጥፉ", om: "Beeksisa Hojii Qulqulluu fi Qindaa'e Maxxansaa", ti: "ንጹርን ዝተወደበን ምልክታ ስራሕ ኣውጽኡ" },
  empStep1Desc: { en: "Format complete job specifications with headings, tables, flyer banners, and downloadable official PDF circulars.", am: "ዝርዝር የሥራ መስፈርቶችን፣ ሠንጠረዦችን እና የፒዲኤፍ ማስታወቂያዎችን በቀላሉ ያዘጋጁ።", om: "Ibsa hojii guutuu mata duree, gabatee, suuraa fi PDF wajjin qopheessaa.", ti: "ምሉእ ዝርዝር ስራሕ ምስ ሰሌዳታት፣ ስእልን PDF ምልክታን ኣዳልዉ።" },
  empStep2Title: { en: "Azmera Candidate Pre-Screening", am: "በአዝመራ ቅድመ እጩ ማጣሪያ", om: "Calallii Duraa Kaadhimamtootaa Azmeraa", ti: "ቅድመ-ምጽራይ ሕጹያት ብኣዝመራ" },
  empStep2Desc: { en: "Our recruitment agency pre-screens and shortlists qualified candidates through direct phone interviews and online CV evaluation.", am: "ቡድናችን ብቁ እጩዎችን በስልክ እና በሲቪ ግምገማ በፍጥነት ያጣራል።", om: "Gareen keenya kaadhimamtoota gahumsa qaban bilbilaa fi CVn dursa ni calala.", ti: "ጉጅለና ብቑዓት ሕጹያት ብስልክን ብምዘና ሲቪን ኣቐዲሙ የጻሪ።" },
  empStep3Title: { en: "Manage Pipeline & Extend Offers", am: "የቅጥር ሂደትን ያስተዳድሩ እና የሥራ ግብዣ ይላኩ", om: "Adeemsa Qacarii Hogganaa fi Carraa Dhiyeessaa", ti: "መስርሕ ቅጥሪ ኣመሓድሩን ዕድል ቅጥሪ ስደዱን" },
  empStep3Desc: { en: "Review candidate profiles, schedule interviews into your calendar, and hire top qualified Ethiopian talent.", am: "የእጩዎችን መገለጫ ይመልከቱ፣ ቃለ መጠይቅ ያስይዙ እና ብቁ ባለሙያዎችን ይቅጠሩ።", om: "Profaayila kaadhimamtootaa ilaalaa, gaaffii fi deebii qopheessaa, ogeessota ciccimoo qacaraa.", ti: "ፕሮፋይል ሕጹያት ርኣዩ፣ ቃለ-መሕትቶ ኣትሕዙ፣ ብቑዓት ሰብ ሞያ ቅጸሩ።" },
  viewOnPageLink: { en: "View on page ↓", am: "በገጹ ላይ ይመልከቱ ↓", om: "Fuula irratti ilaali ↓", ti: "ኣብ ገጽ ርኣይ ↓" },
  exploreOpenVacancies: { en: "Explore Open Vacancies →", am: "ክፍት ቦታዎችን ይመልከቱ →", om: "Hojiiwwan Banaa Sakatta'i →", ti: "ክፉታት ስራሓት ድለይ →" },
  postVacancyNow: { en: "Post a Vacancy Now →", am: "ክፍት ሥራ አሁን ያስታውቁ →", om: "Amma Hojii Maxxansi →", ti: "ሕጂ ክፉት ስራሕ ኣውጽእ →" },
  // Auth & Demo Persona in SignInView
  accountIdentity: { en: "Account Identity", am: "የመለያ ዓይነት", om: "Eenyummaa Akkaawuntii", ti: "መንነት ኣካውንት" },
  adminRoleLabel: { en: "Admin", am: "አስተዳዳሪ", om: "Bulchaa", ti: "ኣመሓዳሪ" },
  emailOrPhoneLabel: { en: "Email or Ethiopian Phone (+251)", am: "ኢሜይል ወይም የኢትዮጵያ ስልክ (+251)", om: "Imeelii ykn Bilbila Itoophiyaa (+251)", ti: "ኢመይል ወይ ስልኪ ኢትዮጵያ (+251)" },
  emailOrPhonePlaceholder: { en: "you@domain.com or 0911...", am: "you@domain.com ወይም 0911...", om: "you@domain.com ykn 0911...", ti: "you@domain.com ወይ 0911..." },
  passwordLabel: { en: "Password", am: "የይለፍ ቃል", om: "Jecha Darbii", ti: "መሕለፊ ቃል" },
  enterPasswordPlaceholder: { en: "Enter your password", am: "የይለፍ ቃልዎን ያስገቡ", om: "Jecha darbii keessan galchaa", ti: "መሕለፊ ቃልኩም የእትዉ" },
  rememberMe: { en: "Remember me", am: "አስታውሰኝ", om: "Na yaadadhu", ti: "ዘክረኒ" },
  signingIn: { en: "Signing in...", am: "በመግባት ላይ...", om: "Seenaa jira...", ti: "ኣብ ምእታው..." },
  demoPersonaTitle: { en: "Demo Persona Quick Access", am: "የሙከራ መለያ ፈጣን መግቢያ", om: "Seensa Ariifachiisaa Yaalii", ti: "ቅልጡፍ መእተዊ ፈተነ" },
  demoPersonaSubtitle: { en: "Explore a role workspace in one click or browse as a visitor", am: "በአንድ ጠቅታ የሥራ ፈላጊ፣ የቀጣሪ ወይም የጎብኚ እይታን ይሞክሩ", om: "Cuqaasaa tokkoon bakka hojii ilaalaa ykn akka daawwataatti itti fufaa", ti: "ብሓደ ጠውቂ ናይ ደላይ ስራሕ፣ ቀጣሪ ወይ በጻሒ ገጽ ፈትኑ" },
  visitorRole: { en: "Visitor", am: "ጎብኚ", om: "Daawwataa", ti: "በጻሒ" },
  orDivider: { en: "or", am: "ወይም", om: "ykn", ti: "ወይ" },
  connectingGoogle: { en: "Connecting Google...", am: "ከGoogle ጋር በመገናኘት ላይ...", om: "Google waliin wal qabsiisaa jira...", ti: "ምስ Google ኣብ ምርኻብ..." },
  iWantToJoinAs: { en: "I want to join as:", am: "መቀላቀል የምፈልገው እንደ፦", om: "Akka armaan gadiitti makamuu barbaada:", ti: "ክጽንበር ዝደሊ ከም፡" },
  employerRecruiter: { en: "Employer / Recruiter", am: "ቀጣሪ / ድርጅት", om: "Qacaraa / Dhaabbata", ti: "ቀጣሪ / ትካል" },
  fullNameLabel: { en: "Full Name (in English or Amharic)", am: "ሙሉ ስም", om: "Maqaa Guutuu", ti: "ምሉእ ሽም" },
  companyNameLabel: { en: "Company / Organization Name", am: "የድርጅት / የኩባንያ ስም", om: "Maqaa Dhaabbataa", ti: "ሽም ትካል / ኩባንያ" },
  emailAddressLabel: { en: "Email Address", am: "ኢሜይል አድራሻ", om: "Teessoo Imeelii", ti: "ኣድራሻ ኢመይል" },
  ethiopianPhoneLabel: { en: "Ethiopian Phone", am: "የኢትዮጵያ ስልክ ቁጥር", om: "Bilbila Itoophiyaa", ti: "ስልኪ ኢትዮጵያ" },
  primaryCityLabel: { en: "Primary City / Sub-City", am: "ዋና ከተማ / ክፍለ ከተማ", om: "Magaalaa / Kutaa Magaalaa", ti: "ቀንዲ ከተማ / ክፍለ ከተማ" },
  passwordMin8Label: { en: "Password (min. 8 characters)", am: "የይለፍ ቃል (ቢያንስ 8 ቁምፊዎች)", om: "Jecha Darbii (xiqqaatu qubee 8)", ti: "መሕለፊ ቃል (ብውሑዱ 8 ፊደላት)" },
  createStrongPassword: { en: "Create strong password", am: "ጠንካራ የይለፍ ቃል ይፍጠሩ", om: "Jecha darbii cimaa uumaa", ti: "ብርቱዕ መሕለፊ ቃል ፍጠሩ" },
  agreeTermsPrefix: { en: "I agree to the Azmera Job", am: "የአዝመራ ጆብስ", om: "Waliigaltee tajaajilaa fi iccitii Azmera Job", ti: "ናይ ኣዝመራ ጆብስ" },
  andWord: { en: "and", am: "እና", om: "fi", ti: "ን" },
  agreeTermsSuffix: { en: "accepted.", am: "እስማማለሁ።", om: "nan fudhaddha.", ti: "ይሰማማዕ።" },
  creatingAccount: { en: "Creating account...", am: "መለያ በመፍጠር ላይ...", om: "Akkaawuntii uumaa jira...", ti: "ኣካውንት ኣብ ምፍጣር..." },
  enter6DigitOtp: { en: "Enter the 6-digit verification code sent to your email or phone.", am: "ወደ ኢሜይልዎ ወይም ስልክዎ የተላከውን ባለ 6 አሃዝ ኮድ ያስገቡ።", om: "Koodii mirkaneessaa lakkoofsa 6 imeelii ykn bilbila keessanitti ergame galchaa.", ti: "ናብ ኢመይልኩም ወይ ስልክኹም ዝተላእከ 6 ኣሃዝ ኮድ የእትዉ።" },
  selectAccountSub: { en: "Select your account type to personalize your experience.", am: "አገልግሎቱን ለእርስዎ ለማስተካከል የመለያ ዓይነት ይምረጡ።", om: "Muuxannoo keessan sirreessuuf gosa akkaawuntii filadhaa.", ti: "ተመኩሮኹም ንምትዕርራይ ዓይነት ኣካውንት ምረጹ።" },
  selectedBadge: { en: "Selected", am: "ተመርጧል", om: "Filatameera", ti: "ተመሪጹ" },
  seekerCardDesc: { en: "Explore thousands of verified vacancies, build your professional CV, and apply directly to top Ethiopian employers.", am: "የተረጋገጡ ክፍት ቦታዎችን ያስሱ፣ ሲቪዎን ይገንቡ እና በቀጥታ ያመልክቱ።", om: "Carraa hojii mirkaneeffame sakatta'aa, CV keessan ijaaraa fi kallattiin iyyadhaa.", ti: "ዝተረጋገጹ ስራሓት ድለዩ፣ ሲቪኹም ህነጹን ብቐጥታ ኣመልክቱን።" },
  seekerPerk1: { en: "Free candidate profile", am: "ነጻ የእጩ መገለጫ", om: "Profaayila bilisaa", ti: "ናጻ ፕሮፋይል ሕጹይ" },
  seekerPerk2: { en: "ETB salary transparency", am: "ግልጽ የብር ደሞዝ", om: "Ifummaa mindaa ETB", ti: "ግሉጽነት ደሞዝ ብር" },
  seekerPerk3: { en: "Application status tracking", am: "የማመልከቻ ሂደት ክትትል", om: "Hordoffii haala iyyannoo", ti: "ክትትል ኩነታት ማመልከቻ" },
  employerCardDesc: { en: "Post job openings, screen qualified Ethiopian candidates, review CVs, and schedule interviews with ease.", am: "ክፍት ቦታዎችን ይለጥፉ፣ ብቁ እጩዎችን ያጣሩ፣ ሲቪ ይገምግሙ እና ቃለ መጠይቅ ያስይዙ።", om: "Hojii maxxansaa, kaadhimamtoota calalaa, CV ilaalaa fi gaaffii qopheessaa.", ti: "ክፉታት ስራሓት ኣውጽኡ፣ ሕጹያት ኣጽርዩ፣ ሲቪ ርኣዩ፣ ቃለ-መሕትቶ ኣትሕዙ።" },
  employerPerk1: { en: "Verified company badge", am: "የተረጋገጠ የድርጅት ባጅ", om: "Mallattoo mirkaneessaa dhaabbataa", ti: "ዝተረጋገጸ ባጅ ትካል" },
  employerPerk2: { en: "Rich applicant pipeline", am: "የተደራጀ የእጩዎች መከታተያ", om: "Hordoffii iyyattootaa guutuu", ti: "ዝተማልአ መስርሕ ኣመልከትቲ" },
  employerPerk3: { en: "Built-in interview tool", am: "አብሮገነብ የቃለ መጠይቅ መሣሪያ", om: "Meeshaa gaaffii fi deebii keessoo", ti: "ውሽጣዊ መሳርሒ ቃለ-መሕትቶ" },
  passwordUpdatedTitle: { en: "Password Updated!", am: "የይለፍ ቃል ተዘምኗል!", om: "Jechi Darbii Haaromfameera!", ti: "መሕለፊ ቃል ተሓዲሱ!" },
  verifyCodeResetTitle: { en: "Verify Code & Reset", am: "ኮድ ያረጋግጡ እና ይቀይሩ", om: "Koodii Mirkaneessi & Jijjiiri", ti: "ኮድ ኣረጋግጽን ቀይርን" },
  passwordUpdatedDesc: { en: "Your password has been changed. Sign in with your new credentials.", am: "የይለፍ ቃልዎ ተቀይሯል። በአዲሱ መረጃዎ ይግቡ።", om: "Jechi darbii keessan jijjiirameera. Eenyummaa haaraan seenaa.", ti: "መሕለፊ ቃልኩም ተቐዪሩ ኣሎ። ብሓዲሽ መረዳእታኹም እተዉ።" },
  enterPhoneOrEmailDesc: { en: "Enter your phone number or email to receive a recovery code", am: "የማረጋገጫ ኮድ ለማግኘት ስልክ ቁጥርዎን ወይም ኢሜይልዎን ያስገቡ", om: "Koodii deebisaa argachuuf bilbila ykn imeelii keessan galchaa", ti: "ኮድ መመለሲ ንምርካብ ስልኪ ወይ ኢመይል የእትዉ" },
  ethiopianSmsTab: { en: "Ethiopian SMS (+251)", am: "የኢትዮጵያ ኤስኤምኤስ (+251)", om: "SMS Itoophiyaa (+251)", ti: "ናይ ኢትዮጵያ SMS (+251)" },
  mobilePhoneLabel: { en: "Mobile Phone Number", am: "የሞባይል ስልክ ቁጥር", om: "Lakkoofsa Bilbila Moobaayilii", ti: "ቁጽሪ ሞባይል ስልኪ" },
  sendVerificationCode: { en: "Send Verification Code", am: "የማረጋገጫ ኮድ ላክ", om: "Koodii Mirkaneessaa Ergi", ti: "ኮድ መረጋገጺ ስደድ" },
  sendingLabel: { en: "Sending...", am: "በመላክ ላይ...", om: "Ergaa jira...", ti: "ኣብ ምልኣኽ..." },
  sixDigitCodeLabel: { en: "6-Digit Verification Code", am: "ባለ 6 አሃዝ የማረጋገጫ ኮድ", om: "Koodii Mirkaneessaa Lakkoofsa 6", ti: "6 ኣሃዝ ኮድ መረጋገጺ" },
  newPasswordLabel: { en: "New Password", am: "አዲስ የይለፍ ቃል", om: "Jecha Darbii Haaraa", ti: "ሓዲሽ መሕለፊ ቃል" },
  min8CharsPlaceholder: { en: "At least 8 characters", am: "ቢያንስ 8 ቁምፊዎች", om: "Xiqqaatu qubee 8", ti: "ብውሑዱ 8 ፊደላት" },
  updatePasswordBtn: { en: "Update Password", am: "የይለፍ ቃል አዘምን", om: "Jecha Darbii Haaromsi", ti: "መሕለፊ ቃል ኣሐድስ" },
  updatingLabel: { en: "Updating...", am: "በማዘመን ላይ...", om: "Haaromsaa jira...", ti: "ኣብ ምሕዳስ..." },
  changeOrResend: { en: "Change phone/email or Resend", am: "ስልክ/ኢሜይል ቀይር ወይም ድጋሚ ላክ", om: "Bilbila/Imeelii jijjiiri ykn deebisi ergi", ti: "ስልኪ/ኢመይል ቀይር ወይ ደጊምካ ስደድ" },
  // Landing Page Remaining Sections
  adminVerifiedLabel: { en: "Admin Verified", am: "በአስተዳዳሪ የተረጋገጠ", om: "Bulchaan Mirkaneeffame", ti: "ብኣመሓዳሪ ዝተረጋገጸ" },
  topCompRangeLabel: { en: "Top Compensation Range:", am: "ከፍተኛ የደሞዝ ክልል፦", om: "Daangaa Mindaa Olaanaa:", ti: "ላዕለዋይ ደረጃ ደሞዝ፡" },
  compRangeVal: { en: "15,000 - 195,000 ETB / month", am: "15,000 - 195,000 ብር / ወር", om: "15,000 - 195,000 ETB / ji'atti", ti: "15,000 - 195,000 ETB / ወርሒ" },
  handpickedBanner: { en: "HANDPICKED VERIFIED OPENINGS", am: "የተመረጡ የተረጋገጡ ክፍት ቦታዎች", om: "HOJIIWWAN FILATAMOO MIRKANEEFFAMAN", ti: "ዝተመርጹ ዝተረጋገጹ ክፉታት ስራሓት" },
  allHandpickedTab: { en: "All Handpicked", am: "ሁሉም የተመረጡ", om: "Hunda Filatamoo", ti: "ኩሎም ዝተመርጹ" },
  fastTrackTab: { en: "Fast-Track Direct Apply", am: "ፈጣን ቀጥታ ማመልከቻ", om: "Iyyannoo Kallattii Saffisaa", ti: "ቅልጡፍ ቀጥታዊ ማመልከቻ" },
  hospitalityTab: { en: "Hospitality & Hotels", am: "ሆስፒታሊቲ እና ሆቴሎች", om: "Hoteela fi Keessummeessaa", ti: "ሆስፒታሊቲን ሆቴላትን" },
  ngoTab: { en: "NGO & Leadership", am: "መንግስታዊ ያልሆኑ እና አመራር", om: "NGO fi Hoggansa", ti: "NGOን መሪሕነትን" },
  techTab: { en: "Tech & Software", am: "ቴክኖሎጂ እና ሶፍትዌር", om: "Teeknooloojii fi Sooftiweerii", ti: "ቴክኖሎጂን ሶፍትዌርን" },
  bankingTab: { en: "Banking & Finance", am: "ባንክ እና ፋይናንስ", om: "Baankii fi Faayinaansii", ti: "ባንክን ፋይናንስን" },
  vacanciesWord: { en: "Vacancies", am: "ክፍት ቦታዎች", om: "Hojiiwwan", ti: "ክፉታት ቦታታት" },
  exploreAllJobsBtn: { en: "Explore All Active Positions", am: "ሁሉንም ንቁ የሥራ ቦታዎች ይመልከቱ", om: "Hojiiwwan Banaa Hunda Sakatta'i", ti: "ኩሎም ንጡፋት ስራሓት ርኣይ" },
  preScreenedPool: { en: "PRE-SCREENED TALENT POOL", am: "ቀድሞ የተጣሩ ባለሙያዎች", om: "OGEESSOTA DURSA CALALAMAN", ti: "ኣቐዲሞም ዝተጻረዩ ሰብ ሞያ" },
  topCandidatesHeading: { en: "Top Ethiopian Candidates Ready for Immediate Hire", am: "ለቅጥር ዝግጁ የሆኑ ምርጥ ኢትዮጵያውያን ባለሙያዎች", om: "Kaadhimamtoota Itoophiyaa Ciccimoo Qacariif Qophaa'an", ti: "ንቅጥሪ ድሉዋት ዝኾኑ ብሉጻት ሰብ ሞያ ኢትዮጵያ" },
  topCandidatesDesc: { en: "Engineers, directors, hotel specialists, and designers vetted by Azmera Job Connect.", am: "በአዝመራ የተጣሩ መሐንዲሶች፣ ዳይሬክተሮች፣ የሆቴል ባለሙያዎች እና ዲዛይነሮች።", om: "Injinerooni, daayirektaroonni fi ogeessonni Azmeraan calalaman.", ti: "ብኣዝመራ ዝተጻረዩ መሃንዲሳት፣ ዳይሬክተራትን ሰብ ሞያ ሆቴልን።" },
  viewFullTalentPipeline: { en: "View Full Talent Pipeline", am: "ሙሉ የባለሙያዎች ዝርዝር ይመልከቱ", om: "Tarree Ogeessotaa Guutuu Ilaali", ti: "ምሉእ ዝርዝር ሰብ ሞያ ርኣይ" },
  availableNow: { en: "AVAILABLE NOW", am: "አሁን ዝግጁ", om: "AMMA QOPHII", ti: "ሕጂ ድሉው" },
  yrsExpLabel: { en: "yrs exp", am: "ዓመት ልምድ", om: "waggaa muuxannoo", ti: "ዓመት ተመኩሮ" },
  requestCandidateProfile: { en: "Request Candidate Profile", am: "የእጩውን መገለጫ ይጠይቁ", om: "Profaayila Kaadhimamaa Gaafadhu", ti: "ፕሮፋይል ሕጹይ ሕተት" },
  streamlinedPlatform: { en: "STREAMLINED TWO-SIDED PLATFORM", am: "ቀላል እና ዘመናዊ የሁለት ወገን መድረክ", om: "WALTAAJJII QINDAA'AA GAMA LACHUU", ti: "ቅልጡፍ ክልተ-ወገናዊ መድረኽ" },
  verifiedFeedback: { en: "VERIFIED FEEDBACK", am: "የተረጋገጡ አስተያየቶች", om: "YAADA MIRKANEEFFAME", ti: "ዝተረጋገጸ ርኢቶ" },
  whatLeadersSay: { en: "What Leaders & Professionals Say", am: "መሪዎች እና ባለሙያዎች ምን ይላሉ?", om: "Hoggantoonnii fi Ogeessonni Maal Jedhu?", ti: "መራሕትን ሰብ ሞያን እንታይ ይብሉ?" },
  monetizationGatewaysBanner: { en: "ETHIOPIAN MONETIZATION & PAYMENT GATEWAYS", am: "የኢትዮጵያ የክፍያ መንገዶች እና ዋጋዎች", om: "KARAALEE KAFFALTII ITOOPHIYAA FI GATII", ti: "መንገድታት ክፍሊት ኢትዮጵያን ዋጋታትን" },
  standardVacancyTitle: { en: "Standard Vacancy", am: "መደበኛ የሥራ ማስታወቂያ", om: "Beeksisa Hojii Idilee", ti: "መደበኛ ምልክታ ስራሕ" },
  featuredVacancyTitle: { en: "Featured + Fast-Track", am: "ተመራጭ + ፈጣን ማጣሪያ", om: "Adda + Calallii Saffisaa", ti: "ዝተፈለየ + ቅልጡፍ ምጽራይ" },
  vipBroadcastTitle: { en: "VIP Mega Broadcast", am: "ቪአይፒ ሜጋ ስርጭት", om: "Tamsaasa Guddaa VIP", ti: "ቪኣይፒ ሜጋ ብሮድካስት" },
  per30Days: { en: "ETB / 30 Days", am: "ብር / 30 ቀናት", om: "ETB / Guyyaa 30", ti: "ETB / 30 መዓልቲ" },
  perPriority: { en: "ETB / Priority", am: "ብር / ቅድሚያ", om: "ETB / Dursaa", ti: "ETB / ቀዳምነት" },
  standardPlanDesc: { en: "Ideal for single role hiring across cafes, retail, or standard office positions in Ethiopia.", am: "ለአንድ የሥራ መደብ ቅጥር (ካፌ፣ ንግድ ወይም የቢሮ ሥራ) ተስማሚ።", om: "Qacarii hojii tokkoo (kaaffee, daldala ykn hojii biiroo) tiif mijataa.", ti: "ንሓደ ስራሕ ቅጥሪ (ካፈ፣ ንግዲ ወይ ቢሮ ስራሕ) ተስማሚ።" },
  featuredPlanDesc: { en: "Maximum visibility with gold badge, pinned to the top of category searches and 48-hour matching.", am: "በወርቅ ባጅ ከፍተኛ ታይነት እና በ48 ሰዓት ውስጥ የእጩ ማዛመድ።", om: "Mul'ina olaanaa mallattoo warqii fi walitti fufinsa sa'aatii 48 keessatti.", ti: "ብወርቂ ባጅ ላዕለዋይ ርእየትን ኣብ 48 ሰዓት ምትእስሳር ሕጹያትን።" },
  vipPlanDesc: { en: "Multi-lingual broadcast across Telegram and Facebook with dedicated coordinator screening.", am: "በቴሌግራም እና ፌስቡክ በብዙ ቋንቋ ስርጭት ከልዩ የአስተባባሪ ማጣሪያ ጋር።", om: "Tamsaasa afaanota hedduu Telegiraamii fi Feesbuukii irratti calallii addaa waliin.", ti: "ብብዙሕ ቋንቋ ኣብ ቴሌግራምን ፌስቡክን ምዝርጋሕ ምስ ፍሉይ ምጽራይ።" },
  liveOnPortal30Days: { en: "Live on portal for 30 days", am: "ለ30 ቀናት በመድረኩ ላይ ይቆያል", om: "Guyyaa 30f waltajjicha irratti ni tura", ti: "ን30 መዓልቲ ኣብ መድረኽ ይጸንሕ" },
  candidateAppDashboard: { en: "Candidate application dashboard", am: "የእጩዎች ማመልከቻ መቆጣጠሪያ", om: "Daashboordii iyyannoo kaadhimamtootaa", ti: "ዳሽቦርድ ማመልከቻ ሕጹያት" },
  payViaLocalGateways: { en: "Pay via Telebirr, CBE, or M-Pesa", am: "በቴሌብር፣ CBE ወይም M-Pesa ይክፈሉ", om: "Telebirr, CBE ykn M-Pesa tiin kaffalaa", ti: "ብቴሌብር፣ CBE ወይ M-Pesa ክፈሉ" },
  featuredBadgeBullet: { en: "Gold FEATURED badge pinned at top", am: "ከላይ የሚሰቀል የወርቅ ባጅ", om: "Mallattoo warqii gubbaa irratti maxxanu", ti: "ኣብ ላዕሊ ዝስቀል ወርቃዊ ባጅ" },
  telegramChannelAlertBullet: { en: `Telegram ${AZMERA_TELEGRAM_HANDLE} channel alert`, am: `በ${AZMERA_TELEGRAM_HANDLE} ቴሌግራም ማስታወቂያ`, om: `Beeksisa Telegiraamii ${AZMERA_TELEGRAM_HANDLE}`, ti: `ምልክታ ቴሌግራም ${AZMERA_TELEGRAM_HANDLE}` },
  talentMatch48hBullet: { en: "48-Hour Talent Matching by Azmera", am: "በአዝመራ የ48 ሰዓት የባለሙያ ማዛመድ", om: "Walitti fufinsa ogeessaa sa'aatii 48", ti: "ኣብ 48 ሰዓት ምትእስሳር ሰብ ሞያ" },
  trilingualBroadcastBullet: { en: "Multilingual broadcast (Amharic, Tigrigna, Oromo, English)", am: "በአማርኛ፣ ትግርኛ፣ ኦሮምኛ እና እንግሊዝኛ ስርጭት", om: "Tamsaasa afaanota Amaariffaa, Tigiriffaa, Oromoo fi Ingiliffaa", ti: "ብትግርኛ፣ ኣምሓርኛ፣ ኦሮምኛን እንግሊዝኛን ምዝርጋሕ" },
  priorityPinBullet: { en: `Priority ${AZMERA_TELEGRAM_HANDLE} pin & coordination`, am: `በ${AZMERA_TELEGRAM_HANDLE} ቀዳሚ ስርጭት እና ማስተባበር`, om: `Dursaa ${AZMERA_TELEGRAM_HANDLE} fi qindoomina`, ti: `ቀዳምነት ኣብ ${AZMERA_TELEGRAM_HANDLE} ምስ ቅንብር` },
  directPhoneScreenBullet: { en: "Direct phone screening by Azmera team", am: "በአዝመራ ቡድን ቀጥታ የስልክ ማጣሪያ", om: "Calallii bilbilaa kallattii garee Azmeraan", ti: "ቀጥታዊ ምጽራይ ስልኪ ብጉጅለ ኣዝመራ" },
  pay1500Etb: { en: "Pay 1,500 ETB", am: "1,500 ብር ይክፈሉ", om: "1,500 ETB Kaffali", ti: "1,500 ETB ክፈል" },
  pay2500Etb: { en: "Pay 2,500 ETB", am: "2,500 ብር ይክፈሉ", om: "2,500 ETB Kaffali", ti: "2,500 ETB ክፈል" },
  connectWithAzmera: { en: "CONNECT WITH AZMERA JOBS", am: "ከአዝመራ ጆብስ ጋር ይገናኙ", om: "AZMERA JOBS WALIIN WAL QUNNAMAA", ti: "ምስ ኣዝመራ ጆብስ ተራኸቡ" },
  footerDesc: { en: "Ethiopia's leading employment marketplace connecting verified talent with top employers across Addis Ababa, Mekelle, Hawassa, and nationwide.", am: "በአዲስ አበባ፣ መቀሌ፣ ሐዋሳ እና በመላው ኢትዮጵያ የተረጋገጡ ባለሙያዎችን ከምርጥ ቀጣሪዎች ጋር የሚያገናኝ ቀዳሚ የሥራ መድረክ።", om: "Finfinnee, Maqalee, Hawaasaa fi Itoophiyaa guutuutti ogeessota mirkaneeffaman qacartoota waliin wal qunnamsiisu.", ti: "ኣብ ኣዲስ ኣበባ፣ መቐለ፣ ሃዋሳን መላእ ኢትዮጵያን ዝተረጋገጹ ሰብ ሞያ ምስ ብሉጻት ቀጠርቲ ዘራኽብ መድረኽ።" },
  followConnect: { en: "Follow & Connect", am: "ይከተሉን እና ይገናኙ", om: "Nu Hordofaa & Wal Qunnamaa", ti: "ተኸተሉናን ተራኸቡን" },
  forJobSeekersFooter: { en: "For Job Seekers", am: "ለሥራ ፈላጊዎች", om: "Barbaaddota Hojiif", ti: "ንደለይቲ ስራሕ" },
  browseAllVacancies: { en: "Browse All Vacancies", am: "ሁሉንም ክፍት ቦታዎች ያስሱ", om: "Hojiiwwan Hunda Sakatta'i", ti: "ኩሎም ክፉታት ስራሓት ድለይ" },
  createCandidateProfile: { en: "Create Candidate Profile", am: "የእጩ መገለጫ ይፍጠሩ", om: "Profaayila Kaadhimamaa Uumaa", ti: "ፕሮፋይል ሕጹይ ፍጠሩ" },
  telegramJobAlerts: { en: "Telegram Job Alerts", am: "የቴሌግራም የሥራ ማንቂያዎች", om: "Beeksisa Hojii Telegiraamii", ti: "መፍለጢታት ስራሕ ቴሌግራም" },
  forEmployersHr: { en: "For Employers & HR", am: "ለቀጣሪዎች እና HR", om: "Qacartootaa fi HRf", ti: "ንቀጠርትን HRን" },
  postVacancyLink: { en: "Post a Vacancy", am: "ክፍት ሥራ ይለጥፉ", om: "Hojii Maxxansi", ti: "ክፉት ስራሕ ኣውጽእ" },
  manageJobPostings: { en: "Manage Job Postings", am: "የሥራ ማስታወቂያዎችን ያስተዳድሩ", om: "Beeksisa Hojii Hoggani", ti: "ምልክታታት ስራሕ ኣመሓድር" },
  preScreenedTalentSearch: { en: "Pre-Screened Talent Search", am: "የተጣሩ ባለሙያዎች ፍለጋ", om: "Barbaacha Ogeessota Calalamanii", ti: "ምድላይ ዝተጻረዩ ሰብ ሞያ" },
  regionalHubs: { en: "Regional Hubs", am: "የክልል ማዕከላት", om: "Wiirtuuwwan Naannoo", ti: "ዞባዊ ማእከላት" },
  privacyPolicy: { en: "Privacy Policy", am: "የግላዊነት ፖሊሲ", om: "Imaammata Iccitii", ti: "ፖሊሲ ግላዊነት" },
  termsOfService: { en: "Terms of Service", am: "የአገልግሎት ውሎች", om: "Waliigaltee Tajaajilaa", ti: "ውዕል ኣገልግሎት" },
  verificationStandards: { en: "Verification Standards", am: "የማረጋገጫ መስፈርቶች", om: "Ulaagaalee Mirkaneessaa", ti: "መዐቀኒታት ምርግጋጽ" },
  copyrightNotice: { en: "© 2026 Azmera Jobs (Azmera Job Connect). All rights reserved.", am: "© 2026 አዝመራ ጆብስ። መብቱ በሕግ የተጠበቀ ነው።", om: "© 2026 Azmera Jobs. Mirgi hundi seeraan eegamaadha.", ti: "© 2026 ኣዝመራ ጆብስ። ኩሉ መሰል ዝተሓለወ እዩ።" },
  // Modals, Seeker, Employer, Admin Common Labels
  allTab: { en: "All", am: "ሁሉም", om: "Hunda", ti: "ኩሉ" },
  activeTab: { en: "Active", am: "ንቁ", om: "Si'aawaa", ti: "ንጡፍ" },
  completedTab: { en: "Completed", am: "የተጠናቀቀ", om: "Xumurame", ti: "ዝተዛዘመ" },
  savedJobsDesc: { en: "Keep track of job openings you want to review and apply to later.", am: "በኋላ ለመመልከት እና ለማመልከት የፈለጉትን ክፍት ቦታዎች እዚህ ይከታተሉ።", om: "Hojiiwwan booda ilaaluu fi iyyachuu barbaaddan asitti hordofaa.", ti: "ጸኒሕኩም ክትርእይዎምን ክትመልክቱሎምን እትደልዩ ስራሓት ኣብዚ ተኸታተሉ።" },
  savedJobsEmptyDesc: { en: "When you find a vacancy you like, tap the bookmark icon to save it here.", am: "የሚፈልጉትን ሥራ ሲያገኙ ለማስቀመጥ የዕልባት ምልክቱን ይንኩ።", om: "Hojii jaallattan yoo argattan mallattoo qusannoo tuqaa.", ti: "ዝፈተኹሞ ስራሕ ምስ ረኸብኩም ንምዕቃብ ምልክት ዕልባት ጠውቑ።" },
  directFastTrackTitle: { en: "Direct Agent Fast-Track Application", am: "ፈጣን ቀጥታ ማመልከቻ በአዝመራ", om: "Iyyannoo Kallattii Saffisaa Azmeraa", ti: "ቀጥታዊ ቅልጡፍ ማመልከቻ ብኣዝመራ" },
  directFastTrackDesc: { en: "The employer has assigned Azmera Job Connect to directly screen and place qualified candidates immediately. You can contact Azmera directly via Telegram or Phone for fast scheduling!", am: "ቀጣሪው ብቁ እጩዎችን በቀጥታ እንድናጣራ ወክሎናል። ለፈጣን ቀጠሮ በቴሌግራም ወይም በስልክ በቀጥታ ያግኙን!", om: "Qacaraan kaadhimamtoota kallattiin akka calallu nu ramadeera. Telegiraamii ykn bilbilaan nu qunnamaa!", ti: "ቀጣሪ ብቑዓት ሕጹያት ብቐጥታ ከነጻሪ ወኪሉና ኣሎ። ንቅልጡፍ ቆጸራ ብቴሌግራም ወይ ብስልኪ ተራኸቡና!" },
  applyViaTelegramLabel: { en: "Apply via Azmera Telegram", am: "በአዝመራ ቴሌግራም ያመልክቱ", om: "Telegiraamii Azmeraan Iyyadhu", ti: "ብቴሌግራም ኣዝመራ ኣመልክት" },
  callDirectlyLabel: { en: "Call Directly:", am: "በቀጥታ ይደውሉ፦", om: "Kallattiin Bilbili:", ti: "ብቐጥታ ደውል፡" },
  applyOfficialPortal: { en: "Apply on Official Portal", am: "በዋናው ድረ-ገጽ ያመልክቱ", om: "Poortaala Idileetti Iyyadhu", ti: "ኣብ ወግዓዊ መድረኽ ኣመልክት" },
  vacanciesAvailable: { en: "Vacancies Available", am: "ክፍት ቦታዎች አሉ", om: "Bakka Hojii Banaa", ti: "ክፉታት ቦታታት ኣለዉ" },
  copiedLabel: { en: "Copied", am: "ተቀድቷል", om: "Waraabameera", ti: "ተቐዲሑ" },
  copyLinkLabel: { en: "Copy Link", am: "አገናኙን ቅዳ", om: "Liinkii Waraabi", ti: "ሊንክ ቅዳሕ" },
  meetingRoomLink: { en: "Meeting Room Link", am: "የስብሰባ ክፍል አገናኝ", om: "Liinkii Kutaa Walgahii", ti: "ሊንክ ክፍሊ ኣኼባ" },
  joinVideoCallHere: { en: "Join Video Call Here", am: "የቪዲዮ ጥሪውን እዚህ ይቀላቀሉ", om: "Bilbila Viidiyoo Asitti Makami", ti: "ናይ ቪድዮ ጻውዒት ኣብዚ ተጸንበር" },
  hideInAppVideo: { en: "Hide In-App Video", am: "ቪዲዮውን ደብቅ", om: "Viidiyoo Dhoksi", ti: "ቪድዮ ሕባእ" },
  openMeetingNewTab: { en: "Open Meeting in New Tab", am: "ስብሰባውን በአዲስ ትር ክፈት", om: "Walgahii Taabii Haaraatti Bani", ti: "ኣኼባ ኣብ ሓዲሽ ታብ ክፈት" },
  interviewPendingTitle: { en: "Interview Link Pending HR Schedule", am: "የቃለ መጠይቅ አገናኝ በመጠበቅ ላይ", om: "Liinkii Gaaffii Eegamaa Jira", ti: "ሊንክ ቃለ-መሕትቶ ይጽበ ኣሎ" },
  interviewPendingDesc: { en: "Your application is in the Interview stage. As soon as the hiring manager finalizes the time slot and room URL, it will appear right here.", am: "ማመልከቻዎ በቃለ መጠይቅ ደረጃ ላይ ነው። ቀጣሪው ሰዓቱን እና አገናኙን ሲያዘጋጅ እዚህ ይታያል።", om: "Iyyannoon keessan sadarkaa gaaffii irra jira. Akkuma yeroon qophaa'een asitti mul'ata.", ti: "ማመልከቻኹም ኣብ ደረጃ ቃለ-መሕትቶ ኣሎ። ሰዓትን ሊንክን ምስ ተወደአ ኣብዚ ክረአ እዩ።" },
  scheduleLabel: { en: "Schedule:", am: "ቀጠሮ፦", om: "Sagantaa:", ti: "ቆጸራ፡" },
  interviewerLabel: { en: "Interviewer:", am: "ጠያቂ፦", om: "Gaafataa:", ti: "ሓታቲ፡" },
  notesLabel: { en: "Notes:", am: "ማስታወሻዎች፦", om: "Yaadannoo:", ti: "መዘኻኸሪ፡" },
  phoneNumberLabel: { en: "Phone Number", am: "ስልክ ቁጥር", om: "Lakkoofsa Bilbilaa", ti: "ቁጽሪ ስልኪ" },
  interviewVenueLabel: { en: "Interview Venue", am: "የቃለ መጠይቅ ቦታ", om: "Iddoo Gaaffii", ti: "ቦታ ቃለ-መሕትቶ" },
  copyDetailsLabel: { en: "Copy Details", am: "ዝርዝሩን ቅዳ", om: "Bal'ina Waraabi", ti: "ዝርዝር ቅዳሕ" },
  directConversations: { en: "Direct Conversations", am: "ቀጥታ ውይይቶች", om: "Haasawa Kallattii", ti: "ቀጥታዊ ዝርርባት" },
  searchConversationsPlaceholder: { en: "Search messages or recruiter...", am: "መልእክቶችን ወይም ቀጣሪ ይፈልጉ...", om: "Ergaa ykn qacaraa barbaadi...", ti: "መልእኽትታት ወይ ቀጣሪ ድለይ..." },
  markCompletedLabel: { en: "Mark Completed", am: "ተጠናቅቋል በል", om: "Xumurameera Jedhi", ti: "ተዛዚሙ በል" },
  noInterviewsView: { en: "No interviews in this view", am: "በዚህ ክፍል ቃለ መጠይቅ የለም", om: "Kana keessatti gaaffiin hin jiru", ti: "ኣብዚ ገጽ ቃለ-መሕትቶ የለን" },
  scheduleFromCardsHint: { en: "Schedule an interview directly from the applicant cards.", am: "ከእጩዎች ካርድ ላይ በቀጥታ ቃለ መጠይቅ ያስይዙ።", om: "Kaardii iyyattootaa irraa kallattiin gaaffii qopheessaa.", ti: "ካብ ካርድታት ኣመልከትቲ ብቐጥታ ቃለ-መሕትቶ ኣትሕዙ።" },
  completePaymentVia: { en: "Complete Checkout via Ethiopian Gateway", am: "ክፍያውን በኢትዮጵያ መንገድ ያጠናቅቁ", om: "Kaffaltii Karaa Itoophiyaatiin Xumuri", ti: "ክፍሊት ብመንገዲ ኢትዮጵያ ዛዝም" },
  confirmPayBtn: { en: "Confirm & Pay", am: "አረጋግጥ እና ክፈል", om: "Mirkaneessi & Kaffali", ti: "ኣረጋግጽን ክፈልን" },
  verifyPaymentNow: { en: "Verify Payment Now", am: "ክፍያውን አሁን አረጋግጥ", om: "Kaffaltii Amma Mirkaneessi", ti: "ክፍሊት ሕጂ ኣረጋግጽ" },
  paymentVerifiedTitle: { en: "Payment Verified & Settled", am: "ክፍያው ተረጋግጧል", om: "Kaffaltiin Mirkaneeffameera", ti: "ክፍሊት ተረጋጊጹ ኣሎ" },
  downloadVatReceipt: { en: "Print / Download VAT Receipt", am: "የVAT ደረሰኝ አውርድ / አትም", om: "Nagahee VAT Buusi / Maxxansi", ti: "ቅብሊት VAT ኣውርድ / ሕተም" },
  closeBtnLabel: { en: "Close", am: "ዝጋ", om: "Cufi", ti: "ዕጾ" },
  allLocationsFilter: { en: "All Locations", am: "ሁሉም ቦታዎች", om: "Iddoowwan Hunda", ti: "ኩሎም ቦታታት" },
  allExperienceFilter: { en: "All Experience", am: "ሁሉም ልምድ", om: "Muuxannoo Hunda", ti: "ኩሉ ተመኩሮ" },
  juniorExpFilter: { en: "Junior (0-2 yrs)", am: "ጀማሪ (0-2 ዓመት)", om: "Jalqabaa (waggaa 0-2)", ti: "ጀማሪ (0-2 ዓመት)" },
  midExpFilter: { en: "Mid (3-5 yrs)", am: "መካከለኛ (3-5 ዓመት)", om: "Giddugaleessaa (waggaa 3-5)", ti: "ማእከላይ (3-5 ዓመት)" },
  seniorExpFilter: { en: "Senior (5+ yrs)", am: "ከፍተኛ (5+ ዓመት)", om: "Olaanaa (waggaa 5+)", ti: "ላዕለዋይ (5+ ዓመት)" },
  searchCandidatesPlaceholder: { en: "Search name, title, or skill...", am: "ስም፣ የሥራ መደብ ወይም ክህሎት ይፈልጉ...", om: "Maqaa, gahee ykn ogummaa barbaadi...", ti: "ሽም፣ ስራሕ ወይ ክእለት ድለይ..." },
  createTalentPoolBtn: { en: "Create Talent Pool", am: "የባለሙያ ቡድን ፍጠር", om: "Kuusaa Ogeessotaa Uumi", ti: "እኩብ ሰብ ሞያ ፍጠር" },
  totalSpentLabel: { en: "Total Spent", am: "ጠቅላላ ወጪ", om: "Baasii Waliigalaa", ti: "ጠቕላላ ወጻኢ" },
  taxCompliantVat: { en: "100% Tax Compliant with VAT", am: "100% ከVAT ጋር ሕጋዊ", om: "100% VAT waliin seera qabeessa", ti: "100% ምስ VAT ሕጋዊ" },
  leadDirectorLevel: { en: "Lead / Director", am: "መሪ / ዳይሬክተር", om: "Hoogganaa / Daayirektara", ti: "መራሒ / ዳይሬክተር" },
  internshipType: { en: "Internship", am: "ልምምድ", om: "Leenjii Hojii", ti: "ስልጠና ስራሕ" },
  searchJobsHeroBtn: { en: "Explore Jobs", am: "ሥራዎችን ያስሱ", om: "Hojiiwwan Sakatta'i", ti: "ስራሓት ድለይ" },
  popularTagSoftware: { en: "Software & Next.js", am: "ሶፍትዌር እና Next.js", om: "Sooftiweerii & Next.js", ti: "ሶፍትዌርን Next.jsን" },
  popularTagFastTrack: { en: "Fast-Track Direct Apply", am: "ፈጣን ቀጥታ ማመልከቻ", om: "Iyyannoo Kallattii Saffisaa", ti: "ቅልጡፍ ቀጥታዊ ማመልከቻ" },
  featuredGoldBadge: { en: "FEATURED", am: "ተመራጭ", om: "FILATAMAA", ti: "ዝተመርጸ" },
  retainerPlanTag: { en: "CORPORATE RETAINER", am: "የድርጅት ወርሃዊ ኮንትራት", om: "WALIIGALTEE DHAABBATAATII", ti: "ወርሓዊ ኩንትራት ትካላት" },
  retainerPlanTitle: { en: "Monthly Hotel & Corporate Retainer", am: "ወርሃዊ የሆቴል እና የድርጅት ኮንትራት", om: "Waliigaltee Ji'aa Hoteela fi Dhaabbataa", ti: "ወርሓዊ ኩንትራት ሆቴልን ትካላትን" },
  perMonthLabel: { en: "ETB / Per Month", am: "ብር / በወር", om: "ETB / Ji'atti", ti: "ETB / ንወርሒ" },
  retainerPlanDesc: { en: "Unlimited monthly hiring partnership designed for hotels, restaurants, and fast-growing organizations.", am: "ለሆቴሎች፣ ሬስቶራንቶች እና በፍጥነት ለሚያድጉ ድርጅቶች ያልተገደበ ወርሃዊ የቅጥር አገልግሎት።", om: "Hoteelotaa fi dhaabbilee saffisaan guddachaa jiraniif qacarii ji'aa daangaa hin qabne.", ti: "ንሆቴላት፣ ቤት መግብን ብቅልጡፍ ንዝዓብያ ትካላትን ደረት ዘይብሉ ወርሓዊ ቅጥሪ።" },
  retainerBullet1: { en: "Unlimited job vacancy postings per month", am: "ያልተገደበ ወርሃዊ የሥራ ማስታወቂያዎች", om: "Beeksisa hojii daangaa hin qabne ji'atti", ti: "ኣብ ወርሒ ደረት ዘይብሉ ምልክታታት ስራሕ" },
  retainerBullet2: { en: "Priority Telegram pinning & portal banner", am: "ቅድሚያ የቴሌግራም ማስታወቂያ እና የድርጅት ባነር", om: "Beeksisa Telegiraamii dursaa fi baanera", ti: "ቀዳምነት ቴሌግራምን ናይ ትካል ባነርን" },
  retainerBullet3: { en: "Monthly consolidated VAT corporate invoice", am: "ወርሃዊ የተጠቃለለ የVAT ድርጅታዊ ደረሰኝ", om: "Nagahee VAT walitti qabamaa ji'aa", ti: "ወርሓዊ ዝተጠቃለለ ናይ ትካል ቅብሊት VAT" },
  pay5000Etb: { en: "Pay 5,000 ETB", am: "5,000 ብር ይክፈሉ", om: "ETB 5,000 Kaffali", ti: "5,000 ETB ክፈል" },
  skipToContent: { en: "Skip to main content", am: "ወደ ዋናው ይዘት ይዝለሉ", om: "Gara qabiyyee ijoo darbi", ti: "ናብ ቀንዲ ትሕዝቶ ስገር" },
  closeModal: { en: "Close dialog", am: "መስኮቱን ዝጋ", om: "Sanduuqa cufi", ti: "መስኮት ዕጾ" },
  standardPostBadge: { en: "Standard Post", am: "መደበኛ ማስታወቂያ", om: "Beeksisa Idilee", ti: "መደበኛ ምልክታ" },
  featuredListingBadge: { en: "Featured Job Listing", am: "ተመራጭ የሥራ ማስታወቂያ", om: "Beeksisa Hojii Addaa", ti: "ዝተፈለየ ምልክታ ስራሕ" },
  megaBroadcastBadge: { en: "Mega Broadcast & Placement", am: "ሜጋ ስርጭት እና ምደባ", om: "Tamsaasa Guddaa fi Ramaddii", ti: "ሜጋ ብሮድካስትን ምደባን" },
  worldwideRemote: { en: "Worldwide & Remote", am: "ዓለም አቀፍ እና ሪሞት", om: "Addunyaa fi Fageenyaan", ti: "ዓለምለኻውን ርሑቕን" },
  bestMatchSort: { en: "Best Match %", am: "ምርጥ ተዛማጅ %", om: "Walsimannaa %", ti: "ብሉጽ ምትእስሳር %" },
  alertChannels: { en: "Alert Channels:", am: "የማንቂያ መንገዶች፦", om: "Karaalee Beeksisa:", ti: "መንገድታት መፍለጢ፡" },
} as const satisfies Record<string, Record<LangCode, string>>;

export type ExtraTranslationKey = keyof typeof EXTRA_TRANSLATIONS;
export type AnyTranslationKey = BaseTranslationKey | ExtraTranslationKey;

export function tStatus(lang: LangCode, status: string): string {
  switch (status) {
    case "All": return t(lang, "allStatus");
    case "Active": return t(lang, "activeStatus");
    case "Paused": return t(lang, "pausedStatus");
    case "Closed": return t(lang, "closedStatus");
    case "Submitted": return t(lang, "submitted");
    case "Under Review": return t(lang, "underReview");
    case "Shortlisted": return t(lang, "shortlisted");
    case "Interview": return t(lang, "interview");
    case "Assessment": return t(lang, "assessment");
    case "Offer": return t(lang, "offerExtended");
    case "Hired": return t(lang, "hired");
    case "Rejected": return t(lang, "rejected");
    case "Completed": return t(lang, "completedTab");
    case "Scheduled": return t(lang, "interviewScheduled");
    default: return status;
  }
}

export function t(lang: LangCode, key: AnyTranslationKey): string {
  if (key in EXTRA_TRANSLATIONS) {
    const entry = EXTRA_TRANSLATIONS[key as ExtraTranslationKey];
    return entry[lang] ?? entry.en;
  }
  const baseKey = key as BaseTranslationKey;
  return translations[lang]?.[baseKey] ?? translations["en"][baseKey] ?? String(key);
}

export function tCategory(lang: LangCode, category: string): string {
  if (lang === "en") return category;
  const map: Record<string, Record<LangCode, string>> = {
    "Software & IT": { en: "Software & IT", am: "ሶፍትዌር እና አይቲ", om: "Sooftiweerii fi IT", ti: "ሶፍትዌርን አይቲን" },
    "Hospitality & Tourism": { en: "Hospitality & Tourism", am: "ሆቴል እና ቱሪዝም", om: "Hoteela fi Tuuriizimii", ti: "ሆቴልን ቱሪዝምን" },
    "Banking & Finance": { en: "Banking & Finance", am: "ባንክ እና ፋይናንስ", om: "Baankii fi Faayinaansii", ti: "ባንክን ፋይናንስን" },
    "Healthcare & Medical": { en: "Healthcare & Medical", am: "ጤና እና ሕክምና", om: "Fayyaa fi Yaalaa", ti: "ጥዕናን ሕክምናን" },
    "NGO & Humanitarian": { en: "NGO & Humanitarian", am: "መንግስታዊ ያልሆኑ ድርጅቶች", om: "Dhaabbilee Mit-Mootummaa", ti: "መንግስታዊ ዘይኮኑ ትካላት" },
    "Education & Teaching": { en: "Education & Teaching", am: "ትምህርት እና ስልጠና", om: "Barnootaa fi Leenjii", ti: "ትምህርትን ስልጠናን" },
    "Engineering & Construction": { en: "Engineering & Construction", am: "ምህንድስና እና ኮንስትራክሽን", om: "Injinariingii fi Ijaarsa", ti: "ኢንጂነሪንግን ህንጸትን" },
    "Logistics & Transport": { en: "Logistics & Transport", am: "ሎጂስቲክስ እና ትራንስፖርት", om: "Lojistikii fi Geejjiba", ti: "ሎጂስቲክስን መጓዓዝያን" },
    "Logistics & Supply Chain": { en: "Logistics & Supply Chain", am: "ሎጂስቲክስ እና አቅርቦት", om: "Lojistikii fi Dhiyeessii", ti: "ሎጂስቲክስን ቀረብን" },
    "Sales & Marketing": { en: "Sales & Marketing", am: "ሽያጭ እና ማርኬቲንግ", om: "Gurgurtaa fi Beeksisa", ti: "ንግድን ዕዳጋን" },
    "UI/UX & Product Design": { en: "UI/UX & Product Design", am: "UI/UX እና ዲዛይን", om: "Dizaayinii UI/UX", ti: "UI/UXን ዲዛይንን" },
    "Customer Service & Spa": { en: "Customer Service & Spa", am: "የደንበኞች አገልግሎት እና ስፓ", om: "Tajaajila Maamiltootaa", ti: "ኣገልግሎት ዓማዊልን ስፓን" },
    "Telecommunications": { en: "Telecommunications", am: "ቴሌኮሙኒኬሽን", om: "Telekoominikeeshinii", ti: "ቴሌኮሙኒኬሽን" },
    "Data & Analytics": { en: "Data & Analytics", am: "ዳታ እና ትንተና", om: "Daataa fi Xiinxala", ti: "ዳታን ትንታነን" },
    "Executive Management": { en: "Executive Management", am: "ከፍተኛ አመራር", om: "Hoggansa Olaanaa", ti: "ላዕለዋይ ኣመራርሓ" },
  };
  return map[category]?.[lang] || category;
}

export function tWorkplaceType(lang: LangCode, type: string): string {
  if (type === "Remote") return t(lang, "remote");
  if (type === "Hybrid") return t(lang, "hybrid");
  if (type === "On-site") return t(lang, "onSite");
  return type;
}

export function tJobType(lang: LangCode, type: string): string {
  if (type === "Full-time") return t(lang, "fullTime");
  if (type === "Part-time") return t(lang, "partTime");
  if (type === "Contract") return t(lang, "contract");
  if (type === "Internship") return t(lang, "internshipType");
  if (type === "Remote") return t(lang, "remote");
  if (type === "Hybrid") return t(lang, "hybrid");
  return type;
}

export function tExperienceLevel(lang: LangCode, level: string): string {
  if (level.startsWith("Entry")) return t(lang, "entryLevel");
  if (level.startsWith("Mid")) return t(lang, "midLevel");
  if (level.startsWith("Senior")) return t(lang, "seniorLevel");
  if (level.startsWith("Lead")) return t(lang, "leadDirectorLevel");
  return level;
}
