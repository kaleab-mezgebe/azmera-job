"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { apiFetchRaw } from "@/lib/api";
import { BASE_PATH } from "@/lib/constants";
import { PaymentMethodType, PaymentTransaction, PaymentModalOptions } from "@/types";
import { calculateVatBreakdown, openPrintableVatInvoice } from "@/lib/invoice";
import { getApiErrorMessage, isValidEthiopianPhone } from "@/lib/validation";
import { MOCK_PAYMENT_GATEWAYS } from "@/data/mockData";
import ModalPortal from "@/components/common/ModalPortal";
import {
  ChapaBrandIcon,
  TelebirrBrandIcon,
  CbeBrandIcon,
  MpesaBrandIcon,
} from "@/components/common/PaymentBrandIcons";
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Smartphone,
  Building,
  QrCode,
  ArrowRight,
  Download,
  Receipt,
  Loader2,
  ExternalLink,
  Clock,
  CreditCard,
} from "lucide-react";

interface PaymentModalProps {
  options: PaymentModalOptions;
  onClose: () => void;
}

export default function PaymentModal({ options, onClose }: PaymentModalProps) {
  const { showToast, addTransaction, siteCms, lang, seeker, company, role } = useApp();

  const [paymentMode, setPaymentMode] = useState<"chapa" | "manual">("chapa");
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>("telebirr");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const defaultPhone =
    (role === "employer" ? company.phone : seeker.phone)?.trim() || "0911234567";
  const [phoneNumber, setPhoneNumber] = useState(defaultPhone);
  const [manualRefInput, setManualRefInput] = useState("");

  const [step, setStep] = useState<
    "details" | "processing" | "awaiting_chapa" | "pending_manual" | "success"
  >("details");
  const [completedTx, setCompletedTx] = useState<PaymentTransaction | null>(null);
  const [pendingTxRef, setPendingTxRef] = useState<string | null>(null);
  const [chapaCheckoutUrl, setChapaCheckoutUrl] = useState<string | null>(null);
  const [verifyingChapa, setVerifyingChapa] = useState(false);

  const rawGateway =
    MOCK_PAYMENT_GATEWAYS.find((g) => g.id === selectedMethod) || MOCK_PAYMENT_GATEWAYS[0];
  const activeGateway =
    rawGateway.id === "telebirr"
      ? {
          ...rawGateway,
          merchantId: siteCms.paymentChannels.telebirrMerchantId,
          shortCode: siteCms.paymentChannels.telebirrShortCode,
        }
      : rawGateway.id === "cbe"
        ? {
            ...rawGateway,
            accountNumber: siteCms.paymentChannels.cbeAccountNumber,
            merchantId: siteCms.paymentChannels.cbeMerchantId,
          }
        : {
            ...rawGateway,
            merchantId: siteCms.paymentChannels.mpesaShortcode,
          };

  const handleCopy = (text: string, fieldId: string) => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(text);
    }
    setCopiedField(fieldId);
    showToast(`Copied ${text} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleConfirmOnlineChapa = async () => {
    const cleanPhone = phoneNumber.trim();
    if (cleanPhone && !isValidEthiopianPhone(cleanPhone)) {
      showToast("Enter a valid Ethiopian phone number (e.g. 0911234567 or +251911234567).", "error");
      return;
    }

    let chapaWin: Window | null = null;
    try {
      chapaWin = window.open("", "_blank");
      if (chapaWin && chapaWin.document) {
        chapaWin.document.write(
          "<html><body style='font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;background:#F8FAFC;color:#0A2540;'><h3>Connecting to Chapa Secure Checkout...</h3></body></html>"
        );
      }
    } catch {
      chapaWin = null;
    }

    setStep("processing");
    const payerAccount = cleanPhone || "Chapa Checkout";
    const returnBase =
      typeof window !== "undefined" ? `${window.location.origin}${BASE_PATH}` : undefined;

    try {
      const initRes = await apiFetchRaw("/api/payments/initiate", {
        method: "POST",
        body: JSON.stringify({
          sku: options.sku,
          amount: options.amount,
          method: "telebirr",
          purpose: options.purpose,
          purposeLabel: options.purposeLabel,
          payerPhoneOrAccount: payerAccount,
          returnUrl: returnBase,
          metadata: { ...(options.metadata || {}), paymentMode: "chapa" },
        }),
      });
      const initData = (await initRes.json()) as {
        ok?: boolean;
        error?: string;
        mode?: "live" | "sandbox";
        txRef?: string;
        checkoutUrl?: string;
      };

      if (!initRes.ok || !initData?.ok || !initData.txRef) {
        try {
          if (chapaWin && !chapaWin.closed) chapaWin.close();
        } catch {
          // ignore
        }
        setStep("details");
        showToast(getApiErrorMessage(initData, "Payment initialization failed."), "error");
        return;
      }

      if (initData.mode === "live" && initData.checkoutUrl) {
        setPendingTxRef(initData.txRef);
        setChapaCheckoutUrl(initData.checkoutUrl);
        setStep("awaiting_chapa");

        try {
          if (options.pendingJobData) {
            localStorage.setItem(
              "azm_pending_job_post",
              JSON.stringify({ txRef: initData.txRef, jobData: options.pendingJobData })
            );
          }
        } catch {
          // ignore storage limits
        }

        if (chapaWin && !chapaWin.closed) {
          try {
            chapaWin.opener = null;
            chapaWin.location.href = initData.checkoutUrl;
            showToast("Chapa checkout opened in a new tab. Complete payment, then return here.", "info");
            return;
          } catch {
            // fall through to same-tab redirect
          }
        }

        showToast("Redirecting to Chapa Secure Checkout...", "info");
        window.location.assign(initData.checkoutUrl);
        return;
      }

      try {
        if (chapaWin && !chapaWin.closed) chapaWin.close();
      } catch {
        // ignore
      }

      const confirmRes = await apiFetchRaw("/api/payments/confirm-sandbox", {
        method: "POST",
        body: JSON.stringify({
          txRef: initData.txRef,
          method: "telebirr",
          payerPhoneOrAccount: payerAccount,
        }),
      });
      const confirmData = (await confirmRes.json()) as {
        ok?: boolean;
        error?: string;
        transaction?: PaymentTransaction;
      };

      if (!confirmRes.ok || !confirmData?.ok || !confirmData.transaction) {
        setStep("details");
        showToast(confirmData?.error || "Payment verification failed.", "error");
        return;
      }

      const newTx = confirmData.transaction;
      addTransaction(newTx, { alreadyPersisted: true });
      setCompletedTx(newTx);
      setStep("success");
      showToast(`Payment of ${newTx.amount.toLocaleString()} ETB verified!`, "success");

      if (options.onSuccess) {
        options.onSuccess(newTx);
      }
    } catch {
      try {
        if (chapaWin && !chapaWin.closed) chapaWin.close();
      } catch {
        // ignore
      }
      setStep("details");
      showToast("Network error verifying payment.", "error");
    }
  };

  const handleSubmitManualReference = async () => {
    const cleanRef = manualRefInput.trim().toUpperCase();
    if (cleanRef.length < 6) {
      showToast("Enter your valid transfer reference code (at least 6 characters, e.g. FT26... or TB-...).", "error");
      return;
    }

    setStep("processing");
    try {
      const res = await apiFetchRaw("/api/payments/manual-submit", {
        method: "POST",
        body: JSON.stringify({
          sku: options.sku,
          amount: options.amount,
          method: selectedMethod,
          purpose: options.purpose,
          purposeLabel: options.purposeLabel,
          manualReference: cleanRef,
          payerPhoneOrAccount: phoneNumber.trim() || "Manual Transfer",
          metadata: options.metadata,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        transaction?: PaymentTransaction;
      } | null;

      if (!res.ok || !data?.ok || !data.transaction) {
        setStep("details");
        showToast(getApiErrorMessage(data, "Could not submit manual transfer reference."), "error");
        return;
      }

      addTransaction(data.transaction, { alreadyPersisted: true });
      setCompletedTx(data.transaction);
      setStep("pending_manual");
      showToast("Transfer reference submitted! Admin will verify and activate shortly.", "success");
    } catch {
      setStep("details");
      showToast("Network error submitting manual transfer reference.", "error");
    }
  };

  const handleVerifyChapaNow = useCallback(
    async (silent = false) => {
      if (!pendingTxRef) return;
      setVerifyingChapa(true);
      try {
        const res = await apiFetchRaw("/api/payments/verify", {
          method: "POST",
          body: JSON.stringify({ txRef: pendingTxRef }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          transaction?: PaymentTransaction;
        };
        if (!res.ok || !data?.ok || !data.transaction) {
          if (!silent) {
            showToast(data?.error || "Chapa has not confirmed payment yet. Finish checkout and retry.", "info");
          }
          return;
        }
        try {
          localStorage.removeItem("azm_pending_job_post");
        } catch {
          // ignore
        }
        addTransaction(data.transaction, { alreadyPersisted: true });
        setCompletedTx(data.transaction);
        setStep("success");
        showToast(`Payment of ${data.transaction.amount.toLocaleString()} ETB verified by Chapa!`, "success");
        if (options.onSuccess) {
          options.onSuccess(data.transaction);
        }
      } catch {
        if (!silent) {
          showToast("Network error contacting verification server.", "error");
        }
      } finally {
        setVerifyingChapa(false);
      }
    },
    [pendingTxRef, addTransaction, showToast, options]
  );

  useEffect(() => {
    if (step !== "awaiting_chapa" || !pendingTxRef) return;
    const onFocusOrVisible = () => {
      if (document.visibilityState === "visible") {
        void handleVerifyChapaNow(true);
      }
    };
    window.addEventListener("focus", onFocusOrVisible);
    document.addEventListener("visibilitychange", onFocusOrVisible);
    return () => {
      window.removeEventListener("focus", onFocusOrVisible);
      document.removeEventListener("visibilitychange", onFocusOrVisible);
    };
  }, [step, pendingTxRef, handleVerifyChapaNow]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const { netAmount, vatAmount } = calculateVatBreakdown(options.amount);

  return (
    <ModalPortal>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-modal-title"
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-[#131D2D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto overflow-x-hidden relative flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white dark:bg-[#131D2D] z-10">
            <div className="flex items-center gap-3">
              {paymentMode === "chapa" ? (
                <ChapaBrandIcon className="w-10 h-10 shrink-0 shadow-xs" />
              ) : selectedMethod === "telebirr" ? (
                <TelebirrBrandIcon className="w-10 h-10 shrink-0 shadow-xs" />
              ) : selectedMethod === "cbe" ? (
                <CbeBrandIcon className="w-10 h-10 shrink-0 shadow-xs" />
              ) : (
                <MpesaBrandIcon className="w-10 h-10 shrink-0 shadow-xs" />
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black text-[#0A2540] dark:text-[#F59E0B] uppercase tracking-wider">
                    {paymentMode === "chapa" ? "Chapa Instant Online Checkout" : "Direct Manual Transfer Verification"}
                  </span>
                </div>
                <h2 id="payment-modal-title" className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                  {step === "success"
                    ? t(lang, "paymentVerifiedTitle")
                    : step === "pending_manual"
                      ? "Transfer Submitted for Review"
                      : options.title || t(lang, "completePaymentVia")}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t(lang, "closeModal")}
              className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-5 sm:p-6 space-y-5 flex-1">
            {/* Order Summary Pill */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide block">
                  Selected Service
                </span>
                <p className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {options.purposeLabel}
                </p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide block">
                  Amount to Pay
                </span>
                <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 flex items-baseline gap-1 sm:justify-end">
                  <span>{options.amount.toLocaleString()}</span>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">ETB</span>
                </div>
              </div>
            </div>

            {step === "awaiting_chapa" && (
              <div className="py-8 px-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#0D9488]/10 flex items-center justify-center mx-auto">
                  <ChapaBrandIcon className="w-11 h-11" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Complete Secure Chapa Checkout
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    Chapa opened in a new window for Reference{" "}
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{pendingTxRef}</span>. Pay with telebirr, CBE Birr, M-Pesa, or Card, then click verify below.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                  {chapaCheckoutUrl && (
                    <div className="flex flex-wrap justify-center gap-2">
                      <a
                        href={chapaCheckoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink className="w-4 h-4 text-[#F59E0B]" />
                        <span>Open Chapa Checkout</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => window.location.assign(chapaCheckoutUrl)}
                        className="px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Pay in This Tab</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleVerifyChapaNow(false)}
                    disabled={verifyingChapa}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {verifyingChapa ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying with Chapa...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t(lang, "verifyPaymentNow")}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {step === "processing" && (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-[#00843D] dark:border-t-[#F59E0B] animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-[#0A2540] dark:text-[#F59E0B]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {paymentMode === "chapa" ? "Initializing Chapa Secure Checkout..." : "Submitting Transfer Reference..."}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                    {paymentMode === "chapa"
                      ? "Preparing encrypted Chapa payment session."
                      : "Recording your manual transfer reference for Azmera Admin verification."}
                  </p>
                </div>
              </div>
            )}

            {step === "details" && (
              <>
                {/* Clean Non-Repetitive 2-Mode Payment Choice */}
                <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setPaymentMode("chapa")}
                    className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      paymentMode === "chapa"
                        ? "bg-white dark:bg-[#131D2D] text-[#0A2540] dark:text-[#F59E0B] shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                    }`}
                  >
                    <ChapaBrandIcon className="w-5 h-5 shrink-0" />
                    <span>Online (Chapa Instant)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMode("manual")}
                    className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      paymentMode === "manual"
                        ? "bg-white dark:bg-[#131D2D] text-[#0A2540] dark:text-[#F59E0B] shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                    }`}
                  >
                    <CreditCard className="w-4 h-4 shrink-0" />
                    <span>Manual Transfer (Ref #)</span>
                  </button>
                </div>

                {paymentMode === "chapa" ? (
                  /* ── MODE 1: INSTANT ONLINE CHAPA CHECKOUT (No fake/duplicate manual reference fields!) ── */
                  <div className="p-4 sm:p-5 rounded-2xl border border-teal-500/30 bg-teal-50/40 dark:bg-teal-950/15 space-y-4">
                    <div className="flex items-start gap-3">
                      <ChapaBrandIcon className="w-11 h-11 shrink-0" />
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                          Pay Online via Chapa Hosted Checkout
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          Authorize once inside Chapa using your preferred wallet or bank — verified automatically with zero manual reference entry.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        <TelebirrBrandIcon className="w-4 h-4" />
                        <span>telebirr</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        <CbeBrandIcon className="w-4 h-4" />
                        <span>CBE Birr</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        <MpesaBrandIcon className="w-4 h-4" />
                        <span>M-Pesa</span>
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        Receipt Mobile Number (Optional):
                      </label>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. 0911234567"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white font-mono outline-none focus:border-teal-600"
                      />
                    </div>
                  </div>
                ) : (
                  /* ── MODE 2: MANUAL BANK / MOBILE TRANSFER + REAL REFERENCE SUBMISSION ── */
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2">
                        Choose Direct Transfer Channel:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedMethod("telebirr")}
                          className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                            selectedMethod === "telebirr"
                              ? "border-[#00843D] bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-[#00843D]/30"
                              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <TelebirrBrandIcon className="w-8 h-8" />
                            <span className="text-[9px] font-black uppercase text-[#00843D] bg-[#00843D]/10 px-1.5 py-0.5 rounded">
                              USSD / App
                            </span>
                          </div>
                          <div className="font-black text-xs sm:text-sm text-slate-900 dark:text-white">
                            telebirr
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedMethod("cbe")}
                          className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                            selectedMethod === "cbe"
                              ? "border-[#8A1538] bg-rose-50/60 dark:bg-slate-800 ring-2 ring-[#8A1538]/20 dark:border-[#F59E0B] dark:ring-[#F59E0B]/20"
                              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <CbeBrandIcon className="w-8 h-8" />
                            <span className="text-[9px] font-black uppercase text-[#8A1538] bg-[#8A1538]/10 px-1.5 py-0.5 rounded">
                              Bank FT
                            </span>
                          </div>
                          <div className="font-black text-xs sm:text-sm text-slate-900 dark:text-white">
                            CBE Bank
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedMethod("mpesa")}
                          className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                            selectedMethod === "mpesa"
                              ? "border-[#00B04F] bg-green-50/80 dark:bg-green-950/40 ring-2 ring-[#00B04F]/30"
                              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <MpesaBrandIcon className="w-8 h-8" />
                            <span className="text-[9px] font-black uppercase text-[#00B04F] bg-[#00B04F]/10 px-1.5 py-0.5 rounded">
                              Till Pay
                            </span>
                          </div>
                          <div className="font-black text-xs sm:text-sm text-slate-900 dark:text-white">
                            M-Pesa
                          </div>
                        </button>
                      </div>
                    </div>

                    <div
                      className="p-4 sm:p-5 rounded-2xl border space-y-4"
                      style={{
                        borderColor:
                          selectedMethod === "telebirr"
                            ? "#00843D"
                            : selectedMethod === "cbe"
                            ? "#8A1538"
                            : "#00B04F",
                        backgroundColor:
                          selectedMethod === "telebirr"
                            ? "rgba(0, 132, 61, 0.04)"
                            : selectedMethod === "cbe"
                            ? "rgba(138, 21, 56, 0.04)"
                            : "rgba(0, 176, 79, 0.04)",
                      }}
                    >
                      {selectedMethod === "telebirr" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3">
                            <QrCode className="w-8 h-8 text-[#00843D] shrink-0" />
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase">
                                Merchant Name
                              </span>
                              <span className="font-bold text-slate-900 dark:text-white">
                                {activeGateway.merchantName}
                              </span>
                            </div>
                          </div>
                          <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase">
                                Merchant ID / USSD (*127#)
                              </span>
                              <span className="font-extrabold text-[#00843D] text-sm">
                                {activeGateway.merchantId}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopy(activeGateway.merchantId, "telebirr-merchant")}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                            >
                              {copiedField === "telebirr-merchant" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      )}

                      {selectedMethod === "cbe" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2.5">
                            <Building className="w-6 h-6 text-[#8A1538] shrink-0" />
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase">
                                CBE Account Name
                              </span>
                              <span className="font-bold text-slate-900 dark:text-white">
                                {activeGateway.merchantName}
                              </span>
                            </div>
                          </div>
                          <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase">
                                Account Number (*847#)
                              </span>
                              <span className="font-mono font-black text-[#8A1538] text-sm">
                                {activeGateway.accountNumber}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopy(activeGateway.accountNumber, "cbe-acc")}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                            >
                              {copiedField === "cbe-acc" ? <Check className="w-4 h-4 text-[#8A1538]" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      )}

                      {selectedMethod === "mpesa" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                            <span className="text-[10px] text-slate-400 font-bold block uppercase">
                              Safaricom M-Pesa Merchant
                            </span>
                            <span className="font-bold text-slate-900 dark:text-white">
                              {activeGateway.merchantName}
                            </span>
                          </div>
                          <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-bold block uppercase">
                                M-Pesa Till / Shortcode
                              </span>
                              <span className="font-mono font-black text-[#00B04F] text-sm">
                                {activeGateway.merchantId}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopy(activeGateway.merchantId, "mpesa-till")}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                            >
                              {copiedField === "mpesa-till" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                            Transfer Reference Code *
                          </label>
                          <input
                            type="text"
                            value={manualRefInput}
                            onChange={(e) => setManualRefInput(e.target.value)}
                            placeholder={
                              selectedMethod === "cbe"
                                ? "e.g. FT26319840281"
                                : selectedMethod === "telebirr"
                                  ? "e.g. TB9281746210"
                                  : "e.g. SCL92817402"
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white font-mono outline-none focus:border-[#0A2540]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1">
                            Sender Phone / Account
                          </label>
                          <input
                            type="text"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="e.g. 0911234567"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white font-mono outline-none focus:border-[#0A2540]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-xl flex items-center gap-2.5 text-xs text-amber-900 dark:text-amber-200">
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span>
                    {paymentMode === "chapa"
                      ? "Instant Verification: Chapa settles your service immediately and issues your Ethiopian VAT e-receipt."
                      : "Manual Verification: Once Admin verifies your reference code against our bank/wallet statement, your service activates automatically."}
                  </span>
                </div>
              </>
            )}

            {/* STEP: MANUAL REFERENCE PENDING ADMIN VERIFICATION */}
            {step === "pending_manual" && completedTx && (
              <div className="space-y-4 py-4">
                <div className="p-6 rounded-3xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-[#F59E0B] text-[#0A2540] flex items-center justify-center mx-auto">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    Transfer Reference Logged
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Reference <span className="font-mono font-bold">{completedTx.referenceNumber}</span> ({completedTx.amount.toLocaleString()} ETB) is in the Admin Payment Audit queue. Once confirmed, your service unlocks automatically.
                  </p>
                </div>
              </div>
            )}

            {/* STEP 3: SUCCESS & OFFICIAL E-RECEIPT */}
            {step === "success" && completedTx && (
              <div className="space-y-5 animate-in zoom-in-95 duration-200">
                <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-3">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">
                    Payment Verified Successfully!
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-md">
                    Your transaction has been settled. Your vacancy/service is now active on Azmera Jobs!
                  </p>
                </div>

                {/* Official Ethiopian VAT E-Receipt Card */}
                <div className="p-5 rounded-2xl bg-white dark:bg-[#0B111B] border-2 border-dashed border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-[#F59E0B]" />
                      <span className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                        Azmera Official E-Receipt
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 font-bold">
                      {completedTx.invoiceNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Payment Channel</span>
                      <span className="font-bold text-slate-900 dark:text-white uppercase">
                        {paymentMode === "chapa" ? "Chapa Online" : completedTx.method}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Bank / Tx Reference</span>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {completedTx.referenceNumber}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Date &amp; Time</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Status</span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-600">
                        <Check className="w-3 h-3" /> SETTLED
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Net Subtotal:</span>
                      <span>{netAmount.toLocaleString()} ETB</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>15% VAT Included:</span>
                      <span>{vatAmount.toLocaleString()} ETB</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-slate-500 font-semibold">Total Paid (VAT Inclusive):</span>
                      <span className="text-lg font-black text-slate-900 dark:text-white">
                        {completedTx.amount.toLocaleString()} ETB
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-[#0B111B] flex items-center justify-between gap-3">
            {step === "details" && (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 cursor-pointer"
                >
                  {t(lang, "cancel")}
                </button>

                {paymentMode === "chapa" ? (
                  <button
                    type="button"
                    onClick={() => void handleConfirmOnlineChapa()}
                    className="px-6 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-extrabold flex items-center gap-2 shadow-md transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    <span>Pay Online via Chapa ({options.amount.toLocaleString()} {t(lang, "currency")})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleSubmitManualReference()}
                    className="px-6 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-2 shadow-md transition-all hover:scale-[1.01] cursor-pointer"
                    style={{
                      backgroundColor:
                        selectedMethod === "telebirr"
                          ? "#00843D"
                          : selectedMethod === "cbe"
                          ? "#8A1538"
                          : "#00B04F",
                    }}
                  >
                    <span>Submit Transfer Reference ({options.amount.toLocaleString()} {t(lang, "currency")})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            )}

            {step === "awaiting_chapa" && (
              <>
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 cursor-pointer"
                >
                  {t(lang, "backBtn")}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 cursor-pointer"
                >
                  {t(lang, "closeBtnLabel")}
                </button>
              </>
            )}

            {step === "pending_manual" && (
              <button
                type="button"
                onClick={onClose}
                className="ml-auto px-6 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-extrabold cursor-pointer"
              >
                {t(lang, "closeBtnLabel")}
              </button>
            )}

            {step === "success" && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (completedTx) {
                      const opened = openPrintableVatInvoice(completedTx);
                      showToast(
                        opened
                          ? "VAT invoice opened — select 'Save as PDF' to save."
                          : "VAT invoice HTML saved to downloads.",
                        "success"
                      );
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#F59E0B]" />
                  <span>{t(lang, "downloadVatReceipt")}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#07192C] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0A2540] text-xs font-extrabold cursor-pointer"
                >
                  {t(lang, "closeBtnLabel")}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
