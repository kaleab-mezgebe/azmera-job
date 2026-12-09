"use client";

import React from "react";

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
 * Ethiopian telebirr (Ethio Telecom) brand mark: signature sky-blue (#00AEEF) & lime-green (#8DC63F)
 * dynamic swoosh and stylized 't' emblem on a crisp white tile.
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
      <rect width="40" height="40" rx="11" fill="#FFFFFF" />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" stroke="#BAE6FD" strokeWidth="1.5" />
      {/* Ethio Telecom lime green upper/bottom motion arcs */}
      <path
        d="M7.5 29.5C13.8 25.2 23.2 24.8 32.5 28.4"
        stroke="#8DC63F"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M11 16.5H24.5"
        stroke="#8DC63F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Signature Ethio Telecom sky-blue curving 't' */}
      <path
        d="M18 9.2V21.8C18 24.1 19.4 25.2 21.8 25.2C23.7 25.2 25.4 24.6 27 23.4"
        stroke="#00AEEF"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28.5" cy="14" r="2.5" fill="#00AEEF" />
    </svg>
  );
}

/**
 * Commercial Bank of Ethiopia (CBE & CBE Birr) emblem: Ethiopian royal maroon/purple (#6E1448)
 * with golden circular crest, Ethiopian heritage vault pillars, and crisp CBE monogram.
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
      <rect width="40" height="40" rx="11" fill="#6E1448" />
      <circle cx="20" cy="17.5" r="10.8" stroke="#F59E0B" strokeWidth="1.6" fill="#550E37" />
      <path d="M13 15.2L20 10.6L27 15.2H13Z" fill="#F59E0B" />
      <path d="M15.2 17V22.5M20 17V22.5M24.8 17V22.5" stroke="#FEF3C7" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M12.5 24H27.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      <text
        x="20"
        y="34.2"
        textAnchor="middle"
        fill="#FCD34D"
        fontSize="7.4"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.8"
      >
        CBE
      </text>
    </svg>
  );
}

/**
 * Safaricom Ethiopia M-Pesa emblem: crisp white badge with Safaricom green (#00A859)
 * 'M' mark and signature red (#E31E24) mobile transfer accent.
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
      <rect width="40" height="40" rx="11" fill="#FFFFFF" />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" stroke="#BBF7D0" strokeWidth="1.5" />
      <path
        d="M8.5 25V13.8L14.5 20.8L20.5 13.8V25"
        stroke="#00A859"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="24" y="12.5" width="7.5" height="14" rx="2" fill="#00A859" />
      <path d="M25.8 18.5H30L28.1 16.5M30 20.8H25.8L27.7 22.8" stroke="#E31E24" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="8.5" y="28.2" width="23" height="2.4" rx="1.2" fill="#E31E24" />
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
