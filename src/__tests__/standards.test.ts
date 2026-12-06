import test from "node:test";
import assert from "node:assert/strict";

import {
  formatSalaryRange,
  getApiErrorMessage,
  isTodayOrFutureDate,
  isValidEmail,
  isValidEthiopianPhone,
  isValidUrl,
  normalizeMeetingUrl,
} from "@/lib/validation";
import { buildVatInvoiceHtml, calculateVatBreakdown } from "@/lib/invoice";
import {
  EXTRA_TRANSLATIONS,
  t,
  tCategory,
  tJobType,
  tStatus,
  tWorkplaceType,
  translations,
  type LangCode,
} from "@/lib/i18n";
import { DEFAULT_SITE_CMS } from "@/lib/cms-defaults";
import { computeJobMatch, isCandidatePremiumActive } from "@/lib/matching";

const ALL_LANGS: LangCode[] = ["en", "am", "om", "ti"];

test("validation helpers enforce email, phone, URL, meeting links, and dates", () => {
  assert.equal(isValidEmail("recruiter@azmera.et"), true);
  assert.equal(isValidEmail("invalid-email"), false);
  assert.equal(isValidEmail("user@domain"), false);

  assert.equal(isValidEthiopianPhone("+251911223344"), true);
  assert.equal(isValidEthiopianPhone("0911 223 344"), true);
  assert.equal(isValidEthiopianPhone("0711223344"), true);
  assert.equal(isValidEthiopianPhone("12345"), false);

  assert.equal(isValidUrl("https://azmera.et/jobs"), true);
  assert.equal(isValidUrl("javascript:alert(1)"), false);

  assert.equal(normalizeMeetingUrl("meet.google.com/abc-defg-hij"), "https://meet.google.com/abc-defg-hij");
  assert.equal(normalizeMeetingUrl("abc-defg-hij", true), "https://meet.google.com/abc-defg-hij");
  assert.equal(normalizeMeetingUrl("abc-defg-hij", false), "");
  assert.equal(normalizeMeetingUrl("ftp://meet.google.com/abc"), "");

  assert.equal(isTodayOrFutureDate("2099-12-31"), true);
  assert.equal(isTodayOrFutureDate("2020-01-01"), false);
  assert.equal(isTodayOrFutureDate("not-a-date"), false);

  assert.equal(getApiErrorMessage({ error: "Forbidden" }, "Fallback"), "Forbidden");
  assert.equal(getApiErrorMessage({ message: ["First error", "Second"] }, "Fallback"), "First error");
  assert.equal(getApiErrorMessage(null, "Fallback"), "Fallback");

  assert.equal(formatSalaryRange(0, 0), "Negotiable (ብስምምዕ)");
  assert.equal(formatSalaryRange(15000, 15000), "15,000 ETB");
  assert.equal(formatSalaryRange(0, 25000), "Up to 25,000 ETB");
  assert.equal(formatSalaryRange(15000, 35000), "15,000 - 35,000 ETB");
});

test("invoice helpers compute 15% VAT breakdown accurately and escape HTML XSS payloads", () => {
  const b500 = calculateVatBreakdown(500);
  assert.equal(b500.total, 500);
  assert.equal(b500.netAmount + b500.vatAmount, 500);
  assert.equal(b500.netAmount, 435);
  assert.equal(b500.vatAmount, 65);

  const bNegative = calculateVatBreakdown(-100);
  assert.deepEqual(bNegative, { total: 0, netAmount: 0, vatAmount: 0 });

  const html = buildVatInvoiceHtml({
    id: "tx-1",
    invoiceNumber: "INV-2026-<script>alert(1)</script>",
    purpose: "job_post_featured",
    purposeLabel: 'Featured <img src=x onerror="alert(1)">',
    amount: 1500,
    currency: "ETB",
    method: "telebirr",
    referenceNumber: "CHAPA-REF-123",
    payerPhoneOrAccount: "+251911000000",
    companyName: "Habesha <script>Coffee</script>",
    status: "Completed",
    createdAt: "2026-12-01",
  });

  assert.equal(html.includes("<script>"), false);
  assert.equal(html.includes('onerror="alert(1)"'), false);
  assert.equal(html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"), true);
  assert.equal(html.includes("1,500 ETB"), true);
  assert.equal(html.includes("Official Ethiopian VAT E-Receipt"), true);
});

test("i18n dictionaries maintain 100% key parity across en, am, om, ti with clean copy", () => {
  const enKeys = Object.keys(translations.en).sort();
  assert.ok(enKeys.length > 300, `Expected >300 base keys, found ${enKeys.length}`);

  for (const lang of ALL_LANGS) {
    const langDict = translations[lang] as Record<string, string>;
    const langKeys = Object.keys(langDict).sort();
    assert.deepEqual(langKeys, enKeys, `Language ${lang} dictionary keys differ from en`);

    for (const key of enKeys) {
      const value = langDict[key];
      assert.equal(typeof value, "string", `${lang}.${key} must be a string`);
      assert.ok(value.trim().length > 0, `${lang}.${key} must not be empty`);
      assert.equal(value.includes("🎉"), false, `${lang}.${key} must not contain raw celebration emoji`);
    }
  }

  for (const [key, entry] of Object.entries(EXTRA_TRANSLATIONS)) {
    for (const lang of ALL_LANGS) {
      const value = entry[lang];
      assert.equal(typeof value, "string", `EXTRA_TRANSLATIONS.${key}.${lang} must be a string`);
      assert.ok(value.trim().length > 0, `EXTRA_TRANSLATIONS.${key}.${lang} must not be empty`);
      assert.equal(value.includes("🎉"), false, `EXTRA_TRANSLATIONS.${key}.${lang} must not contain 🎉`);
    }
  }

  assert.equal(t("am", "exploreJobs"), translations.am.exploreJobs);
  assert.equal(t("ti", "skipToContent"), EXTRA_TRANSLATIONS.skipToContent.ti);
  assert.equal(t("om", "closeModal"), EXTRA_TRANSLATIONS.closeModal.om);
  assert.equal(tStatus("am", "Active"), translations.am.activeStatus);
  assert.equal(tCategory("ti", "Software & IT"), "ሶፍትዌርን አይቲን");
  assert.equal(tWorkplaceType("om", "Remote"), translations.om.remote);
  assert.equal(tJobType("am", "Internship"), EXTRA_TRANSLATIONS.internshipType.am);
});

test("DEFAULT_SITE_CMS defines complete pricing, hubs, partners, and legal defaults", () => {
  assert.equal(DEFAULT_SITE_CMS.brand.siteName, "Azmera Jobs");
  assert.deepEqual(
    DEFAULT_SITE_CMS.pricingPlans.map((p) => p.sku),
    ["job_post_standard", "job_post_featured", "social_broadcast_vip", "employer_subscription"]
  );
  assert.ok(DEFAULT_SITE_CMS.trustedPartners.length >= 6);
  assert.ok(DEFAULT_SITE_CMS.regionalHubs.length >= 4);
  assert.ok(DEFAULT_SITE_CMS.testimonials.length >= 3);
  assert.ok(DEFAULT_SITE_CMS.footer.socialLinks.every((s) => s.href.startsWith("https://")));
  assert.ok(DEFAULT_SITE_CMS.paymentChannels.telebirrShortCode.length > 0);
  assert.ok(DEFAULT_SITE_CMS.footer.privacyPolicyText.length > 10);
});

test("Seeker Premium activation check and smart job matching score aligned roles highest", () => {
  const futureDate = new Date(Date.now() + 86400 * 1000).toISOString();
  const expiredDate = new Date(Date.now() - 86400 * 1000).toISOString();

  assert.equal(isCandidatePremiumActive({ isPremium: true, premiumExpiresAt: futureDate }), true);
  assert.equal(isCandidatePremiumActive({ isPremium: true, premiumExpiresAt: expiredDate }), false);
  assert.equal(isCandidatePremiumActive({ isPremium: false }), false);

  const candidate = {
    title: "Senior Cloud DevOps Engineer",
    location: "Addis Ababa",
    bio: "Kubernetes, Terraform, AWS, Docker, and CI/CD automation.",
    skills: ["Kubernetes", "Terraform", "AWS", "Docker"],
    preferences: {
      desiredRole: "DevOps Platform Engineer",
      minSalary: 100000,
      preferredLocation: "Addis Ababa",
    },
  };

  const alignedRemoteJob = {
    id: "j-aligned",
    title: "DevOps Cloud Engineer",
    companyId: "c1",
    companyName: "Ethio Cloud",
    companyLogo: "",
    location: "Remote - Worldwide",
    workplaceType: "Remote" as const,
    category: "Software & IT",
    type: "Full-time" as const,
    experienceLevel: "Senior Level (5+ yrs)" as const,
    salaryMin: 120000,
    salaryMax: 180000,
    salaryCurrency: "ETB",
    salaryPeriod: "monthly" as const,
    postedAt: "Today",
    postedDate: "Today",
    deadline: "Dec 31, 2026",
    description: "Manage Kubernetes clusters on AWS with Terraform.",
    responsibilities: [],
    qualifications: [],
    skills: ["Kubernetes", "AWS", "Terraform"],
    applicantsCount: 0,
    applicantCount: 0,
    status: "Active" as const,
    verified: true,
    approved: true,
    featured: true,
    paymentStatus: "paid" as const,
  };

  const unrelatedJob = {
    ...alignedRemoteJob,
    id: "j-unrelated",
    title: "Hotel Housekeeping Supervisor",
    location: "Bahir Dar",
    workplaceType: "On-site" as const,
    category: "Hospitality & Tourism",
    description: "Inspect rooms and manage housekeeping schedules.",
    skills: ["Hospitality", "Inventory"],
  };

  const highResult = computeJobMatch(candidate, alignedRemoteJob);
  const lowResult = computeJobMatch(candidate, unrelatedJob);

  assert.ok(highResult.score >= 70, `expected >= 70, got ${highResult.score}`);
  assert.ok(highResult.matchedKeywords.length >= 2);
  assert.ok(lowResult.score <= 25, `expected <= 25, got ${lowResult.score}`);
});
