"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { MOCK_PRICING_PACKAGES, MOCK_PAYMENT_GATEWAYS } from "@/data/mockData";
import { PricingPackage, PaymentTransaction } from "@/types";
import { exportTransactionsCsv, openConsolidatedMonthlyInvoice, openPrintableVatInvoice } from "@/lib/invoice";
import { AZMERA_TELEGRAM_HANDLE } from "@/lib/constants";
import ModalPortal from "@/components/common/ModalPortal";
import { PaymentMethodLogo } from "@/components/common/PaymentBrandIcons";
import {
  CreditCard,
  Wallet,
  Receipt,
  Download,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Plus,
  Sparkles,
  Building,
  Smartphone,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Clock,
  X,
} from "lucide-react";

export default function BillingPaymentsView() {
  const { transactions, jobs, openPaymentModal, showToast, company, retainerSubscription, siteCms, setTab, lang } = useApp();

  const resolvedPackages: PricingPackage[] = MOCK_PRICING_PACKAGES.map((pkg) => {
    const sku =
      pkg.id === "pkg-standard"
        ? "job_post_standard"
        : pkg.id === "pkg-featured"
          ? "job_post_featured"
          : pkg.id === "pkg-broadcast"
            ? "social_broadcast_vip"
            : "employer_subscription";
    const cmsPlan = siteCms.pricingPlans.find((p) => p.sku === sku);
    if (!cmsPlan) return pkg;
    return {
      ...pkg,
      name: cmsPlan.title || pkg.name,
      price: cmsPlan.priceEtb,
      billingPeriod: cmsPlan.periodLabel.replace(/^ETB\s*\/\s*/i, "") || pkg.billingPeriod,
      description: cmsPlan.description || pkg.description,
      features: cmsPlan.bullets.length > 0 ? cmsPlan.bullets : pkg.features,
      badge: cmsPlan.badge || pkg.badge,
      recommended: cmsPlan.highlighted ?? pkg.recommended,
    };
  });

  const resolvedGateways = MOCK_PAYMENT_GATEWAYS.map((gw) => {
    if (gw.id === "telebirr") {
      return {
        ...gw,
        merchantId: siteCms.paymentChannels.telebirrMerchantId,
        shortCode: siteCms.paymentChannels.telebirrShortCode,
      };
    }
    if (gw.id === "cbe") {
      return {
        ...gw,
        accountNumber: siteCms.paymentChannels.cbeAccountNumber,
        merchantId: siteCms.paymentChannels.cbeMerchantId,
      };
    }
    return {
      ...gw,
      merchantId: siteCms.paymentChannels.mpesaShortcode,
    };
  });

  const [selectedTab, setSelectedTab] = useState<"packages" | "transactions" | "gateways">("packages");
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentTransaction | null>(null);

  useEffect(() => {
    if (!selectedReceipt) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedReceipt(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedReceipt]);

  const totalSpent = transactions.reduce((acc, t) => acc + t.amount, 0);
  const featuredJobsCount = jobs.filter((j) => j.companyId === company.id && j.featured && j.status === "Active").length;

  const handlePurchasePackage = (pkg: PricingPackage) => {
    const resolvedSku =
      pkg.id === "pkg-standard"
        ? "job_post_standard"
        : pkg.id === "pkg-featured"
        ? "job_post_featured"
        : pkg.id === "pkg-broadcast"
        ? "social_broadcast_vip"
        : "employer_subscription";
    openPaymentModal({
      sku: resolvedSku,
      amount: pkg.price,
      purpose:
        pkg.id === "pkg-standard"
          ? "job_post_standard"
          : pkg.id === "pkg-featured"
          ? "job_post_featured"
          : pkg.id === "pkg-broadcast"
          ? "social_broadcast"
          : "employer_subscription",
      purposeLabel: lang === "am" ? pkg.amharicName : pkg.name,
      title: `Subscribe to ${pkg.name}`,
      description: pkg.description,
      metadata: {
        packageId: pkg.id,
        packageName: pkg.name,
      },
      onSuccess: (tx) => {
        showToast(`${pkg.name} activated successfully for ${company.name}!`, "success");
      },
    });
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Page Header */}
      <div className="bg-white dark:bg-[#131D2D] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-black uppercase tracking-wider">
              Monetization & Billing Center
            </span>
            <span className="text-xs text-slate-400 font-bold">• Ethiopian Birr (ETB)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {t(lang, "billingTitle")}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage your hiring credits, vacancy promotions, and instant payments via Telebirr, CBE Bank, and M-Pesa.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handlePurchasePackage(resolvedPackages[1] || MOCK_PRICING_PACKAGES[1])}
            className="px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0B111B] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Zap className="w-4 h-4" />
            <span>
              Top-up / Post Featured Job ({(resolvedPackages[1]?.price ?? 1500).toLocaleString()} ETB)
            </span>
          </button>
        </div>
      </div>

      {/* Active Corporate Retainer Banner */}
      {retainerSubscription?.active && (
        <div className="p-5 rounded-2xl bg-[#0A2540] dark:bg-[#131D2D] border border-slate-200 dark:border-slate-700 text-white shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-md bg-white/15 text-[10px] font-bold uppercase tracking-wider">
              Active Corporate Retainer · {retainerSubscription.remainingDays} Days Left
            </span>
            <h2 className="text-base sm:text-lg font-bold">
              {retainerSubscription.planName} — Unlimited Monthly Vacancies Unlocked
            </h2>
            <p className="text-xs text-slate-300">
              Dedicated Specialist: <strong>{retainerSubscription.specialistName}</strong> · Priority Telegram &amp; Web Pinning active
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTab("company-profile")}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              Customize Portal Banner
            </button>
            <button
              onClick={() => setTab("post-job")}
              className="px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0B111B] text-xs font-semibold cursor-pointer"
            >
              Post Unlimited Job (0 ETB)
            </button>
          </div>
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Investment */}
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{t(lang, "totalSpentLabel")}</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-xs">
              ETB
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black mt-2 text-slate-900 dark:text-white">
            {totalSpent.toLocaleString()}{" "}
            <span className="text-xs font-bold text-slate-400">ETB</span>
          </div>
          <span className="text-[11px] font-semibold flex items-center gap-1 mt-1 text-emerald-600">
            <TrendingUp className="w-3.5 h-3.5" /> {t(lang, "taxCompliantVat")}
          </span>
        </div>

        {/* Active Promoted Posts */}
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Active Featured Jobs</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-[#D97706] dark:text-[#F59E0B] flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black mt-2 text-slate-900 dark:text-white">
            {featuredJobsCount} {t(lang, "vacanciesWord")}
          </div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1 block">
            Pinned to search &amp; {AZMERA_TELEGRAM_HANDLE}
          </span>
        </div>

        {/* Settled Invoices */}
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{t(lang, "verifiedOnly")}</span>
            <div className="w-9 h-9 rounded-xl bg-[#0A2540]/10 dark:bg-[#F59E0B]/15 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center font-bold text-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black mt-2 text-slate-900 dark:text-white">
            {transactions.filter((t) => t.status === "Completed").length}
          </div>
          <span className="text-[11px] font-semibold text-[#0A2540] dark:text-[#F59E0B] mt-1 block">
            Completed VAT e-receipts
          </span>
        </div>

        {/* Supported Channels */}
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131D2D] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Payment Channels</span>
            <div className="w-9 h-9 rounded-xl bg-[#0A2540]/10 dark:bg-[#F59E0B]/15 text-[#0A2540] dark:text-[#F59E0B] flex items-center justify-center font-bold text-xs">
              <Smartphone className="w-5 h-5" />
            </div>
          </div>
          <div className="text-sm sm:text-xl font-extrabold mt-2 text-slate-900 dark:text-white flex flex-wrap items-center gap-x-1.5 gap-y-0.5 leading-snug">
            <span className="text-[#00843D] dark:text-emerald-400">Telebirr</span> • <span className="text-[#8A1538] dark:text-rose-400">CBE</span> • <span className="text-[#00B04F] dark:text-emerald-300">M-Pesa</span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-600 mt-1 block">
            Instant automated confirmation
          </span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setSelectedTab("packages")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            selectedTab === "packages"
              ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          {t(lang, "packagesTab")}
        </button>
        <button
          onClick={() => setSelectedTab("gateways")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            selectedTab === "gateways"
              ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          {t(lang, "gatewaysTab")} (Telebirr • CBE • M-Pesa)
        </button>
        <button
          onClick={() => setSelectedTab("transactions")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            selectedTab === "transactions"
              ? "bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] shadow-xs"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          {t(lang, "transactionsTab")} ({transactions.length})
        </button>
      </div>

      {/* SECTION 1: PACKAGES & PRICING */}
      {selectedTab === "packages" && (
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Transparent ETB Packages for Top Employers
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Zero hidden fees. Every vacancy includes applicant filtering and Telegram channel alert synchronization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {resolvedPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-colors relative border ${
                  pkg.recommended
                    ? "bg-white dark:bg-[#131D2D] border-2 border-[#0A2540] dark:border-[#F59E0B] shadow-sm"
                    : "bg-white dark:bg-[#131D2D] border-slate-200 dark:border-slate-800 shadow-xs"
                }`}
              >
                {pkg.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0B111B] text-[10px] font-bold rounded-md uppercase tracking-wide">
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
                      {lang === "am" ? pkg.amharicName : pkg.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                        {pkg.price.toLocaleString()}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        ETB
                      </span>
                      <span className="text-[10px] text-slate-400 ml-auto font-semibold">
                        / {pkg.billingPeriod}
                      </span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-2 text-xs">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => handlePurchasePackage(pkg)}
                    className={`w-full px-5 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      pkg.recommended
                        ? "bg-[#F59E0B] hover:bg-[#D97706] text-[#0A2540] shadow-md shadow-[#F59E0B]/20"
                        : "bg-[#0A2540] hover:bg-[#07192C] text-white dark:bg-slate-800 dark:hover:bg-slate-700"
                    }`}
                  >
                    <span>Pay {pkg.price.toLocaleString()} ETB</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-slate-400 font-semibold mt-2">
                    Pay via Telebirr • CBE • M-Pesa
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: PAYMENT GATEWAYS OVERVIEW */}
      {selectedTab === "gateways" && (
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Official Supported Payment Gateways in Ethiopia
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Azmera Jobs supports all 3 primary digital transaction systems in Ethiopia with automated receipt issuance and instant account crediting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resolvedGateways.map((gateway) => (
              <div
                key={gateway.id}
                className="bg-white dark:bg-[#131D2D] rounded-3xl p-6 border shadow-xs flex flex-col justify-between space-y-5"
                style={{ borderColor: gateway.color + "40" }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <PaymentMethodLogo method={gateway.id} className="w-9 h-9" />
                      <span
                        className="px-2.5 py-1 rounded-xl text-white font-extrabold text-xs"
                        style={{ backgroundColor: gateway.color }}
                      >
                        {gateway.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">
                      {gateway.operator}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-black text-base text-slate-900 dark:text-white">
                      {lang === "am" ? gateway.amharicName : gateway.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {gateway.description}
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Merchant Name:</span>
                      <strong className="text-slate-900 dark:text-white text-right">
                        {gateway.merchantName}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">
                        {gateway.id === "cbe" ? "Account Number:" : "Merchant ID / Shortcode:"}
                      </span>
                      <strong className="font-mono font-bold" style={{ color: gateway.color }}>
                        {gateway.accountNumber || gateway.merchantId}
                      </strong>
                    </div>
                    {gateway.shortCode && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">USSD Code:</span>
                        <code className="bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-mono font-bold">
                          {gateway.shortCode}
                        </code>
                      </div>
                    )}
                  </div>

                  {/* Step by step */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Payment Instructions:
                    </span>
                    <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                      {gateway.steps.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => setSelectedTab("packages")}
                    className="w-full px-4 py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-transform hover:scale-[1.01]"
                    style={{ backgroundColor: gateway.color }}
                  >
                    <span>Select Package &amp; Pay via {gateway.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: TRANSACTIONS & OFFICIAL VAT INVOICES */}
      {selectedTab === "transactions" && (
        <div className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Transaction History & Verified E-Receipts
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                All receipts carry official Ethiopian tax and VAT invoice compliance.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  const opened = openConsolidatedMonthlyInvoice(transactions, company);
                  showToast(
                    opened
                      ? "Consolidated Monthly Corporate Tax Invoice opened!"
                      : "Downloaded Consolidated Monthly Corporate Tax Invoice.",
                    "success"
                  );
                }}
                className="px-3.5 py-2 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Receipt className="w-3.5 h-3.5" />
                <span>Monthly Tax Invoice (PDF)</span>
              </button>
              <button
                onClick={() => {
                  exportTransactionsCsv(transactions);
                  showToast("Exported transactions CSV!", "success");
                }}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold text-slate-700 dark:text-slate-300 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Mobile Cards View */}
          <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
            {transactions.map((tx) => (
              <div key={tx.id} className="p-4 space-y-2.5 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono font-bold text-slate-900 dark:text-white block">
                      {tx.invoiceNumber}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{tx.createdAt}</span>
                  </div>
                  <span className="font-black text-slate-900 dark:text-white text-sm shrink-0">
                    {tx.amount.toLocaleString()} ETB
                  </span>
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block">{tx.purposeLabel}</strong>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{tx.companyName || company.name}</span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase text-white ${
                      tx.method === "telebirr"
                        ? "bg-[#00843D]"
                        : tx.method === "cbe"
                        ? "bg-[#8A1538]"
                        : "bg-[#00B04F]"
                    }`}
                  >
                    {tx.method === "telebirr" ? "telebirr" : tx.method === "cbe" ? "CBE Bank" : "M-Pesa"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedReceipt(tx)}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] rounded-xl text-slate-700 dark:text-slate-300 font-bold transition-colors cursor-pointer"
                  >
                    View Receipt
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">Invoice #</th>
                  <th className="p-4">Service & Purpose</th>
                  <th className="p-4">Payment Method</th>
                  <th className="p-4">Bank Ref Code</th>
                  <th className="p-4">Amount (ETB)</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">
                      {tx.invoiceNumber}
                      <span className="block text-[10px] text-slate-400 font-normal">{tx.createdAt}</span>
                    </td>
                    <td className="p-4">
                      <strong className="text-slate-900 dark:text-white block">{tx.purposeLabel}</strong>
                      <span className="text-[10px] text-slate-500">{tx.companyName || company.name}</span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase text-white ${
                          tx.method === "telebirr"
                            ? "bg-[#00843D]"
                            : tx.method === "cbe"
                            ? "bg-[#8A1538]"
                            : "bg-[#00B04F]"
                        }`}
                      >
                        {tx.method === "telebirr" ? "telebirr" : tx.method === "cbe" ? "CBE Bank" : "M-Pesa"}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-slate-600 dark:text-slate-400 font-bold">
                      {tx.referenceNumber}
                    </td>
                    <td className="p-4 font-black text-slate-900 dark:text-white text-sm">
                      {tx.amount.toLocaleString()} ETB
                    </td>
                    <td className="p-4">
                      {tx.status === "Completed" ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {tx.status}
                        </span>
                      ) : tx.status === "Pending" ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-md">
                          Pending Review
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-2 py-0.5 rounded-md">
                          {tx.status}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedReceipt(tx)}
                        className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-[#0A2540] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0A2540] rounded-xl text-slate-700 dark:text-slate-300 font-bold transition-colors cursor-pointer"
                      >
                        View Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* RECEIPT MODAL */}
      {selectedReceipt && (
        <ModalPortal>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedReceipt(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="receipt-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-lg p-6 space-y-5 animate-in zoom-in-95"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-[#F59E0B] flex items-center justify-center">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="receipt-modal-title" className="font-extrabold text-base text-slate-900 dark:text-white">
                    Azmera Verified Tax E-Receipt
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedReceipt.invoiceNumber}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                aria-label={t(lang, "closeModal")}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Service:</span>
                <strong className="text-slate-900 dark:text-white text-right">
                  {selectedReceipt.purposeLabel}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Channel:</span>
                <strong className="uppercase text-slate-900 dark:text-white">
                  {selectedReceipt.method}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reference FT / TX:</span>
                <strong className="font-mono text-emerald-600">
                  {selectedReceipt.referenceNumber}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date Issued:</span>
                <span className="font-semibold">{selectedReceipt.createdAt}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-sm">
                <span className="font-bold">Total Paid:</span>
                <strong className="font-black text-emerald-600 text-base">
                  {selectedReceipt.amount.toLocaleString()} ETB
                </strong>
              </div>
            </div>

            <div className="p-3 bg-amber-50/70 dark:bg-slate-800/70 rounded-xl border border-amber-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>Verified Azmera Jobs employer service receipt.</span>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  const opened = openPrintableVatInvoice(selectedReceipt);
                  showToast(
                    opened
                      ? "VAT receipt opened — select 'Save as PDF' to save."
                      : "VAT receipt saved to downloads.",
                    "success"
                  );
                  setSelectedReceipt(null);
                }}
                className="px-5 py-2.5 bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Receipt</span>
              </button>
            </div>
          </div>
        </div>
        </ModalPortal>
      )}
    </div>
  );
}
