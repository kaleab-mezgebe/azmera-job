import type { Candidate, Job } from "@/types";

export function isCandidatePremiumActive(candidate?: Partial<Candidate> | null): boolean {
  if (!candidate?.isPremium) return false;
  if (!candidate.premiumExpiresAt) return true;
  const expMs = Date.parse(candidate.premiumExpiresAt);
  return Number.isFinite(expMs) && expMs > Date.now();
}

const STOP_WORDS = new Set([
  "and",
  "the",
  "for",
  "with",
  "from",
  "across",
  "verified",
  "job",
  "seeker",
  "senior",
  "junior",
  "lead",
  "level",
  "specialist",
  "professional",
  "full",
  "time",
  "part",
  "work",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#/\s-]/g, " ")
    .split(/[\s,/()-]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

export interface JobMatchResult {
  score: number;
  matchedKeywords: string[];
  reasons: string[];
}

export function computeJobMatch(candidate: Partial<Candidate> | null | undefined, job: Job): JobMatchResult {
  if (!candidate) {
    return { score: 0, matchedKeywords: [], reasons: [] };
  }

  const candTitleRaw = `${candidate.title || ""} ${candidate.preferences?.desiredRole || ""}`.toLowerCase().trim();
  const candTitleTokens = Array.from(new Set(tokenize(candTitleRaw)));
  const candSkills = (candidate.skills || []).map((s) => s.trim()).filter(Boolean);
  const candSkillLower = candSkills.map((s) => s.toLowerCase());
  const candLocation = (candidate.preferences?.preferredLocation || candidate.location || "").toLowerCase();

  const jobTitleLower = (job.title || "").toLowerCase();
  const jobTitleTokens = tokenize(job.title || "");
  const jobCatLower = (job.category || "").toLowerCase();
  const jobSkillLower = (job.skills || []).map((s) => s.toLowerCase().trim());
  const jobCorpus = `${jobTitleLower} ${jobCatLower} ${jobSkillLower.join(" ")} ${(job.description || "").toLowerCase()}`;

  const matchedKeywords: string[] = [];
  const reasons: string[] = [];
  let score = 0;

  const titleHits = candTitleTokens.filter(
    (tok) => jobTitleLower.includes(tok) || jobTitleTokens.includes(tok) || jobCatLower.includes(tok)
  );
  if (candTitleRaw && jobTitleLower && (jobTitleLower.includes(candTitleRaw) || candTitleRaw.includes(jobTitleLower))) {
    score += 50;
    matchedKeywords.push(job.title);
    reasons.push("Exact title match");
  } else if (titleHits.length > 0) {
    const ratio = Math.min(1, titleHits.length / Math.max(1, Math.min(3, candTitleTokens.length)));
    score += Math.round(25 + ratio * 25);
    matchedKeywords.push(...titleHits.slice(0, 3));
    reasons.push(`Title match (${titleHits.slice(0, 2).join(", ")})`);
  }

  const skillHits: string[] = [];
  for (let i = 0; i < candSkills.length; i++) {
    const sLow = candSkillLower[i];
    if (
      jobSkillLower.some((js) => js.includes(sLow) || sLow.includes(js)) ||
      jobCorpus.includes(sLow)
    ) {
      skillHits.push(candSkills[i]);
    }
  }
  if (skillHits.length > 0) {
    const targetDenom = Math.max(1, Math.min(4, Math.max(candSkills.length, jobSkillLower.length)));
    const ratio = Math.min(1, skillHits.length / targetDenom);
    score += Math.round(14 + ratio * 21);
    matchedKeywords.push(...skillHits.slice(0, 4));
    reasons.push(`${skillHits.length} skill${skillHits.length > 1 ? "s" : ""} matched`);
  }

  const jobLoc = (job.location || "").toLowerCase();
  const cityToken = candLocation.split("(")[0].split(",")[0].trim();
  if (job.workplaceType === "Remote" || jobLoc.includes("remote") || jobLoc.includes("worldwide") || jobLoc.includes("global")) {
    score += 15;
    reasons.push("Remote / Global compatible");
  } else if (cityToken && jobLoc.includes(cityToken)) {
    score += 15;
    reasons.push(`Location match (${candidate.location})`);
  } else if (jobLoc.includes("addis") && cityToken.includes("addis")) {
    score += 15;
  }

  if (score < 40 && candidate.bio) {
    const bioHits = tokenize(candidate.bio).filter((tok) => jobTitleTokens.includes(tok));
    if (bioHits.length > 0) {
      score += Math.min(18, bioHits.length * 6);
      matchedKeywords.push(...bioHits.slice(0, 2));
    }
  }

  const finalScore = Math.max(0, Math.min(100, Math.round(score)));
  const uniqueKeywords = Array.from(new Set(matchedKeywords)).slice(0, 5);
  return {
    score: finalScore,
    matchedKeywords: uniqueKeywords,
    reasons: Array.from(new Set(reasons)),
  };
}
