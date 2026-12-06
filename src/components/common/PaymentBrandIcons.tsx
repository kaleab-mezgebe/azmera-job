"use client";

import React from "react";

interface BrandIconProps {
  className?: string;
}

/**
 * Official-style vector badge for Chapa Payment Gateway (emerald teal rounded mark).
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
      <rect x="2.5" y="2.5" width="35" height="35" rx="9" stroke="#34D399" strokeOpacity="0.45" strokeWidth="1.2" />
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
 * Official-style vector badge for Ethio Telecom telebirr (green + yellow mobile money arc).
 */
export function TelebirrBrandIcon({ className = "w-8 h-8" }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#00843D" />
      <path d="M8 29C14 24.5 23 23.5 32 27.5" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M17.5 10.5V22.5C17.5 24 18.5 25 20.2 25H23"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path d="M13.5 15.5H23" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Official-style vector badge for Commercial Bank of Ethiopia (CBE maroon + gold bank arch).
 */
export function CbeBrandIcon({ className = "w-8 h-8" }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#7A1C3A" />
      <path
        d="M10.5 16L20 10.5L29.5 16H10.5Z"
        fill="#F59E0B"
      />
      <path d="M13.5 19V27M20 19V27M26.5 19V27" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10 29.5H30" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Official-style vector badge for Safaricom M-Pesa (green + crimson transfer mark).
 */
export function MpesaBrandIcon({ className = "w-8 h-8" }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#00A651" />
      <path
        d="M11 25V14.5L16.5 21L22 14.5V25"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="25.5" y="13.5" width="4.8" height="13" rx="2.4" fill="#EF4444" />
    </svg>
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
