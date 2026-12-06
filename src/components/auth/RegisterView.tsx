"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { apiFetchRaw } from "@/lib/api";
import { t } from "@/lib/i18n";
import { getApiErrorMessage, isValidEmail, isValidEthiopianPhone } from "@/lib/validation";
import GoogleSignInButton from "./GoogleSignInButton";
import {
  User,
  Building2,
  Mail,
  Lock,
  Phone,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  MapPin,
  Briefcase,
  UploadCloud,
  FileText,
  X,
} from "lucide-react";
import { ETHIOPIAN_LOCATIONS } from "@/data/mockData";

export default function RegisterView() {
  const { role, registerUserAccount, setTab, showToast, lang } = useApp();

  const [roleType, setRoleType] = useState<"seeker" | "employer">(() => {
    if (role === "employer" || role === "seeker") return role;
    if (typeof window !== "undefined") {
      const pending = window.sessionStorage.getItem("azm_register_role");
      if (pending === "employer" || pending === "seeker") return pending;
    }
    return "seeker";
  });
  const [fullName, setFullName] = useState("");
  const [headline, setHeadline] = useState("");
  const [onboardingCvFile, setOnboardingCvFile] = useState<File | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+251 9");
  const [location, setLocation] = useState("Addis Ababa (Bole)");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) {
      showToast("Please agree to the Terms of Service.", "error");
      return;
    }
    const displayName = roleType === "seeker" ? fullName.trim() : companyName.trim();
    if (displayName.length < 2) {
      showToast(roleType === "seeker" ? "Please enter your full name." : "Please enter your company name.", "error");
      return;
    }
    if (!isValidEmail(email)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }
    if (!isValidEthiopianPhone(phone)) {
      showToast("Please enter a valid Ethiopian phone number (e.g. +251 91 123 4567).", "error");
      return;
    }
    if (password.length < 8) {
      showToast("Password must be at least 8 characters long.", "error");
      return;
    }
    if (!otpStep) {
      setSubmitting(true);
      try {
        const res = await apiFetchRaw("/api/auth/otp/request", {
          method: "POST",
          body: JSON.stringify({
            identifier: (phone.trim().length > 6 ? phone : email).trim(),
            phone: phone.trim() || undefined,
            email: email.trim() || undefined,
            purpose: "register",
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          delivered?: boolean;
          optional?: boolean;
          devCode?: string;
        };
        if (!res.ok || !data?.ok) {
          showToast(getApiErrorMessage(data, "Could not send verification OTP."), "error");
          setSubmitting(false);
          return;
        }
        if (data.optional && !data.delivered && !data.devCode) {
          const created = await registerUserAccount({
            role: roleType,
            name: roleType === "seeker" ? fullName.trim() || "New Candidate" : companyName.trim() || "New Employer",
            companyName: roleType === "employer" ? companyName.trim() : undefined,
            title: roleType === "seeker" ? headline.trim() || undefined : undefined,
            email: email.trim(),
            phone: phone.trim(),
            location,
            password,
            onboardingCvFile: roleType === "seeker" ? onboardingCvFile : null,
          });
          if (created.ok && typeof window !== "undefined") {
            window.sessionStorage.removeItem("azm_register_role");
          }
          setSubmitting(false);
          return;
        }
        setOtpStep(true);
        if (data.devCode) {
          setOtpCode(data.devCode);
          setDevOtpHint(data.devCode);
          showToast(`Verification OTP sent (test code: ${data.devCode})`, "info");
        } else {
          setOtpCode("");
          setDevOtpHint(null);
          showToast(`Verification OTP sent to ${phone || email}`, "info");
        }
      } catch {
        showToast("Network error sending OTP.", "error");
      } finally {
        setSubmitting(false);
      }
      return;
    }
    if (!/^\d{6}$/.test(otpCode.trim())) {
      showToast("Please enter the 6-digit verification code.", "error");
      return;
    }
    setSubmitting(true);
    const created = await registerUserAccount({
      role: roleType,
      name: roleType === "seeker" ? fullName || "New Candidate" : companyName || "New Employer",
      companyName: roleType === "employer" ? companyName : undefined,
      title: roleType === "seeker" ? headline.trim() || undefined : undefined,
      email,
      phone,
      location,
      password,
      otpCode: otpCode.trim() || undefined,
      onboardingCvFile: roleType === "seeker" ? onboardingCvFile : null,
    });
    if (created.ok && typeof window !== "undefined") {
      window.sessionStorage.removeItem("azm_register_role");
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 py-10 theme-bg">
      <div className="w-full max-w-lg rounded-3xl border p-6 sm:p-8 shadow-lg" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0A2540]/5 dark:bg-[#F59E0B]/15 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center mx-auto mb-3 border border-slate-200 dark:border-slate-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t(lang, "createAccount")}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Connect with Ethiopia&apos;s top employers and skilled talent
          </p>
        </div>

        {/* Role Toggle */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
            {t(lang, "iWantToJoinAs")}
          </label>
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                setRoleType("seeker");
                setOtpStep(false);
                setOtpCode("");
                setDevOtpHint(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                roleType === "seeker"
                  ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <User className="w-4 h-4" />
              <span>{t(lang, "jobSeeker")}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRoleType("employer");
                setOtpStep(false);
                setOtpCode("");
                setDevOtpHint(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                roleType === "employer"
                  ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>{t(lang, "employerRecruiter")}</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {roleType === "seeker" ? (
            <div className="space-y-3">
              <div>
                <label htmlFor="register-fullname" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                  {t(lang, "fullNameLabel")}
                </label>
                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
                  <User className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    id="register-fullname"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="e.g. Dawit Bekele"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="register-headline" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                  Professional Title / Target Role <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
                  <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    id="register-headline"
                    type="text"
                    placeholder="e.g. Accountant, Software Engineer, Hotel Supervisor"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label htmlFor="register-companyname" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                {t(lang, "companyNameLabel")}
              </label>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
                <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  id="register-companyname"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  required
                  placeholder="e.g. Chapa Technologies / Dashen Bank"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="register-email" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                {t(lang, "emailAddressLabel")}
              </label>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-phone" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                {t(lang, "ethiopianPhoneLabel")}
              </label>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  id="register-phone"
                  name="tel"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="+251 91 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          {roleType === "seeker" && (
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                Upload CV / Resume <span className="font-normal text-slate-400">(Optional — PDF, DOCX, DOC up to 5 MB)</span>
              </label>
              {onboardingCvFile ? (
                <div className="px-3.5 py-2.5 rounded-xl border border-[#F59E0B]/60 bg-amber-50/60 dark:bg-amber-950/20 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                    <span className="font-bold text-slate-900 dark:text-white truncate">{onboardingCvFile.name}</span>
                    <span className="text-[11px] text-slate-500 shrink-0">
                      ({Math.max(1, Math.round(onboardingCvFile.size / 1024))} KB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOnboardingCvFile(null)}
                    aria-label="Remove selected CV"
                    className="p-1 text-slate-400 hover:text-red-500 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="w-full py-2.5 px-3.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 hover:border-[#F59E0B] bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <UploadCloud className="w-4 h-4 text-[#F59E0B]" />
                  <span>Select CV file to upload on sign-up</span>
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      if (file.size > 5 * 1024 * 1024) {
                        showToast("CV file must be 5 MB or smaller.", "error");
                        return;
                      }
                      setOnboardingCvFile(file);
                    }}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          )}

          <div>
            <label htmlFor="register-location" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
              {t(lang, "primaryCityLabel")}
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                id="register-location"
                name="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none cursor-pointer border-none ring-0 focus:outline-none focus:ring-0"
              >
                {ETHIOPIAN_LOCATIONS.filter((l) => !l.includes("All Locations")).map(
                  (loc) => (
                    <option key={loc} value={loc} className="bg-white dark:bg-[#131D2D] text-slate-900 dark:text-white">
                      {loc}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          {roleType === "seeker" && (
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                Upload CV / Resume <span className="font-normal text-slate-400">(Optional — PDF, DOCX, DOC up to 5 MB)</span>
              </label>
              {onboardingCvFile ? (
                <div className="px-3.5 py-2.5 rounded-xl border border-[#F59E0B]/60 bg-amber-50/60 dark:bg-amber-950/20 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                    <span className="font-bold text-slate-900 dark:text-white truncate">{onboardingCvFile.name}</span>
                    <span className="text-[11px] text-slate-500 shrink-0">
                      ({Math.max(1, Math.round(onboardingCvFile.size / 1024))} KB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOnboardingCvFile(null)}
                    aria-label="Remove selected CV"
                    className="p-1 text-slate-400 hover:text-red-500 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="w-full py-2.5 px-3.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 hover:border-[#F59E0B] bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <UploadCloud className="w-4 h-4 text-[#F59E0B]" />
                  <span>Select CV file to upload on sign-up</span>
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      if (file.size > 5 * 1024 * 1024) {
                        showToast("CV file must be 5 MB or smaller.", "error");
                        return;
                      }
                      setOnboardingCvFile(file);
                    }}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          )}

          <div>
            <label htmlFor="register-password" className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
              {t(lang, "passwordMin8Label")}
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus-within:border-[#0A2540] dark:focus-within:border-[#F59E0B] focus-within:bg-white dark:focus-within:bg-[#131D2D] focus-within:ring-2 focus-within:ring-[#0A2540]/10 dark:focus-within:ring-[#F59E0B]/20 transition-all">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                id="register-password"
                name="new-password"
                type="password"
                autoComplete="new-password"
                required
                placeholder={t(lang, "createStrongPassword")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-xs text-slate-900 dark:text-white bg-transparent outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none shadow-none focus:shadow-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {roleType === "seeker" && (
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                Upload CV / Resume <span className="font-normal text-slate-400">(Optional — PDF, DOCX, DOC up to 5 MB)</span>
              </label>
              {onboardingCvFile ? (
                <div className="px-3.5 py-2.5 rounded-xl border border-[#F59E0B]/60 bg-amber-50/60 dark:bg-amber-950/20 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                    <span className="font-bold text-slate-900 dark:text-white truncate">{onboardingCvFile.name}</span>
                    <span className="text-[11px] text-slate-500 shrink-0">
                      ({Math.max(1, Math.round(onboardingCvFile.size / 1024))} KB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOnboardingCvFile(null)}
                    aria-label="Remove selected CV"
                    className="p-1 text-slate-400 hover:text-red-500 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="w-full py-2.5 px-3.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 hover:border-[#F59E0B] bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <UploadCloud className="w-4 h-4 text-[#F59E0B]" />
                  <span>Select CV file to upload on sign-up</span>
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      if (file.size > 5 * 1024 * 1024) {
                        showToast("CV file must be 5 MB or smaller.", "error");
                        return;
                      }
                      setOnboardingCvFile(file);
                    }}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          )}

          <div className="pt-2">
            <label className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 dark:border-slate-700 text-[#0A2540] dark:text-[#F59E0B] focus:ring-[#F59E0B]"
              />
              <span>
                {t(lang, "agreeTermsPrefix")}{" "}
                <span className="text-[#0A2540] dark:text-[#F59E0B] underline font-bold">{t(lang, "termsOfService")}</span> {t(lang, "andWord")}{" "}
                <span className="text-[#0A2540] dark:text-[#F59E0B] underline font-bold">{t(lang, "privacyPolicy")}</span>.
              </span>
            </label>
          </div>

          {otpStep && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-[#F59E0B]/40 space-y-2">
              <label htmlFor="register-otp" className="block text-xs font-extrabold text-[#0A2540] dark:text-[#F59E0B]">
                {t(lang, "verifyOtp")} ({phone || email})
              </label>
              <input
                id="register-otp"
                name="one-time-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131D2D] text-sm font-mono font-black tracking-widest text-center text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {devOtpHint
                  ? `OTP (${devOtpHint}) — ${t(lang, "enter6DigitOtp")}`
                  : t(lang, "enter6DigitOtp")}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm text-white bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] dark:text-[#0A2540] shadow-md shadow-[#0A2540]/20 dark:shadow-[#F59E0B]/20 flex items-center justify-center gap-2 transition-all cursor-pointer mt-4 disabled:opacity-60"
          >
            <span>{submitting ? t(lang, "creatingAccount") : otpStep ? t(lang, "verifyOtp") : t(lang, "registerNow")}</span>
            <ArrowRight className="w-4 h-4 text-[#F59E0B] dark:text-[#0A2540]" />
          </button>
        </form>

        <GoogleSignInButton
          mode="signup"
          selectedRole={roleType}
          companyName={companyName}
          location={location}
        />

        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
          <span className="text-xs text-slate-500 dark:text-slate-400">{t(lang, "alreadyHaveAccount")} </span>
          <button
            type="button"
            onClick={() => setTab("signin")}
            className="text-xs font-bold text-[#B45309] dark:text-[#F59E0B] hover:underline cursor-pointer"
          >
            {t(lang, "signIn")}
          </button>
        </div>
      </div>
    </div>
  );
}
