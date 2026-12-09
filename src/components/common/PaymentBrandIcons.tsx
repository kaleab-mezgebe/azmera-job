"use client";

import React from "react";
import { BASE_PATH } from "@/lib/constants";

interface BrandIconProps {
  className?: string;
}

/**
 * Official-style vector badge for Chapa Payment Gateway (Ethiopia).
 */
export function ChapaBrandIcon({ className = "w-7 h-7" }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#0D9488" />
      <rect x="2.5" y="2.5" width="35" height="35" rx="9" stroke="#6EE7B7" strokeOpacity="0.45" strokeWidth="1.2" />
      <path
        d="M25.8 14.3C24.2 12.8 22.1 12 19.8 12C15 12 11.4 15.5 11.4 20C11.4 24.5 15 28 19.8 28C22.2 28 24.3 27.1 25.9 25.5"
        stroke="white"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <circle cx="27" cy="20" r="2.8" fill="#A7F3D0" />
    </svg>
  );
}

/**
 * Official Ethiopian telebirr logo asset.
 */
export function TelebirrBrandIcon({ className = "w-8 h-8" }: BrandIconProps) {
  return (
    <img
      src={`${BASE_PATH}/logos/telebirr.jpg`}
      alt="telebirr"
      className={`${className} rounded-xl object-contain bg-white p-0.5 border border-slate-200/80 dark:border-slate-700`}
    />
  );
}

/**
 * Official Commercial Bank of Ethiopia (CBE) crest logo asset.
 */
export function CbeBrandIcon({ className = "w-8 h-8" }: BrandIconProps) {
  return (
    <img
      src={`${BASE_PATH}/logos/cbe.png`}
      alt="Commercial Bank of Ethiopia"
      className={`${className} rounded-xl object-contain bg-white p-0.5 border border-slate-200/80 dark:border-slate-700`}
    />
  );
}

/**
 * Official M-Pesa Safaricom Ethiopia logo asset.
 */
export function MpesaBrandIcon({ className = "w-8 h-8" }: BrandIconProps) {
  return (
    <img
      src={`${BASE_PATH}/logos/mpesa.jpg`}
      alt="M-Pesa"
      className={`${className} rounded-xl object-cover bg-[#00A859] border border-emerald-500/30`}
    />
  );
}

export function PaymentMethodLogo({
  method,
  className = "w-8 h-8",
}: {
  method: string;
  className?: string;
}) {
  const normalized = method.toLowerCase();
  if (normalized === "chapa") return <ChapaBrandIcon className={className} />;
  if (normalized === "telebirr") return <TelebirrBrandIcon className={className} />;
  if (normalized === "cbe") return <CbeBrandIcon className={className} />;
  return <MpesaBrandIcon className={className} />;
}
