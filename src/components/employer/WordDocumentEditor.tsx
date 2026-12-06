"use client";

import React, { useState, useRef } from "react";
import { JobAttachment } from "@/types";
import RichDocumentRenderer from "@/components/common/RichDocumentRenderer";
import { uploadFileToAzmera } from "@/lib/uploads";
import { resolveApiAssetUrl } from "@/lib/api";
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Eye,
  Edit3,
  Paperclip,
  Trash2,
  FileText,
  Image as ImageIcon,
  UploadCloud,
  X,
} from "lucide-react";

interface WordDocumentEditorProps {
  description: string;
  onChangeDescription: (val: string) => void;
  attachments: JobAttachment[];
  onChangeAttachments: (files: JobAttachment[]) => void;
  flyerImage?: string;
  onChangeFlyerImage: (url: string | undefined) => void;
  onApplyTemplate?: (templateType: "tdrf" | "skylight" | "fintech") => void;
}

export default function WordDocumentEditor({
  description,
  onChangeDescription,
  attachments,
  onChangeAttachments,
  flyerImage,
  onChangeFlyerImage,
}: WordDocumentEditorProps) {
  const [viewMode, setViewMode] = useState<"edit" | "preview">("edit");
  const [showFlyerInput, setShowFlyerInput] = useState(false);
  const [flyerUrlInput, setFlyerUrlInput] = useState(flyerImage || "");
  const [uploadingAttachment, setUploadingAttachment] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const applyFormat = (prefix: string, suffix = "", fallbackText = "text") => {
    const el = textareaRef.current;
    if (!el) {
      onChangeDescription(`${description}${prefix}${fallbackText}${suffix}`);
      return;
    }
    const start = el.selectionStart ?? description.length;
    const end = el.selectionEnd ?? description.length;
    const selected = description.slice(start, end) || fallbackText;
    const next =
      description.slice(0, start) + prefix + selected + suffix + description.slice(end);
    onChangeDescription(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }, 20);
  };

  const applyLinePrefix = (prefix: string, fallbackText: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChangeDescription(`${description}\n${prefix}${fallbackText}`);
      return;
    }
    const start = el.selectionStart ?? description.length;
    const end = el.selectionEnd ?? description.length;
    const selected = description.slice(start, end) || fallbackText;
    const needsNewline = start > 0 && description[start - 1] !== "\n";
    const insert = `${needsNewline ? "\n" : ""}${prefix}${selected}`;
    const next = description.slice(0, start) + insert + description.slice(end);
    onChangeDescription(next);
    setTimeout(() => {
      el.focus();
    }, 20);
  };

  const handleSaveFlyerUrl = () => {
    const trimmed = flyerUrlInput.trim();
    if (!trimmed) {
      onChangeFlyerImage(undefined);
    } else {
      onChangeFlyerImage(trimmed);
    }
    setShowFlyerInput(false);
  };

  const handleUploadCircular = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadError(null);
    setUploadingAttachment(true);
    try {
      const uploaded = await uploadFileToAzmera(file);
      if (!uploaded.ok) {
        setUploadError(uploaded.error);
        return;
      }
      const lower = uploaded.file.originalName.toLowerCase();
      const attType: JobAttachment["type"] = lower.endsWith(".pdf")
        ? "pdf"
        : lower.endsWith(".docx") || lower.endsWith(".doc")
          ? "docx"
          : "image";
      onChangeAttachments([
        ...attachments,
        {
          id: `att-${Date.now()}`,
          name: uploaded.file.originalName,
          size: uploaded.file.sizeLabel,
          type: attType,
          url: uploaded.file.url,
        },
      ]);
    } finally {
      setUploadingAttachment(false);
    }
  };

  const handleUploadBannerImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadError(null);
    setUploadingBanner(true);
    try {
      const uploaded = await uploadFileToAzmera(file);
      if (!uploaded.ok) {
        setUploadError(uploaded.error);
        return;
      }
      const resolved = resolveApiAssetUrl(uploaded.file.url) || uploaded.file.url;
      onChangeFlyerImage(resolved);
      setFlyerUrlInput(resolved);
      setShowFlyerInput(false);
    } finally {
      setUploadingBanner(false);
    }
  };

  const wordCount = description.trim() ? description.trim().split(/\s+/).length : 0;
  const charCount = description.length;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0C192C] overflow-hidden shadow-xs">
      {/* Compact Editor Header */}
      <div className="px-3 sm:px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          {viewMode === "edit" && (
            <>
              <button
                type="button"
                onClick={() => applyLinePrefix("# ", "Section Heading")}
                className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0A2540] dark:hover:border-[#F59E0B] text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1 cursor-pointer"
                title="Main Heading"
              >
                <Heading1 className="w-3.5 h-3.5" />
                <span>H1</span>
              </button>
              <button
                type="button"
                onClick={() => applyLinePrefix("## ", "Subheading")}
                className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0A2540] dark:hover:border-[#F59E0B] text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1 cursor-pointer"
                title="Subheading"
              >
                <Heading2 className="w-3.5 h-3.5" />
                <span>H2</span>
              </button>
              <button
                type="button"
                onClick={() => applyFormat("**", "**", "bold text")}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0A2540] dark:hover:border-[#F59E0B] text-slate-800 dark:text-slate-100 cursor-pointer"
                title="Bold"
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => applyFormat("*", "*", "italic text")}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0A2540] dark:hover:border-[#F59E0B] text-slate-800 dark:text-slate-100 cursor-pointer"
                title="Italic"
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => applyLinePrefix("• ", "List item")}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0A2540] dark:hover:border-[#F59E0B] text-slate-800 dark:text-slate-100 cursor-pointer"
                title="Bullet list"
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => applyLinePrefix("1. ", "Step item")}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#0A2540] dark:hover:border-[#F59E0B] text-slate-800 dark:text-slate-100 cursor-pointer"
                title="Numbered list"
              >
                <ListOrdered className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlyerUrlInput(flyerImage || "");
                  setShowFlyerInput((v) => !v);
                }}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                  flyerImage
                    ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300"
                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                }`}
                title="Attach promotional banner image URL or upload"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{flyerImage ? "Banner Added" : "Add Banner"}</span>
              </button>
              <label className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#0A2540] dark:hover:border-[#F59E0B] text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer">
                <Paperclip className="w-3.5 h-3.5" />
                <span>{uploadingAttachment ? "Uploading..." : "Attach PDF/DOCX"}</span>
                <input
                  type="file"
                  accept=".pdf,.docx,.doc,image/png,image/jpeg,image/webp"
                  disabled={uploadingAttachment}
                  onChange={handleUploadCircular}
                  className="hidden"
                />
              </label>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-slate-900 p-1 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("edit")}
            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === "edit"
                ? "bg-white dark:bg-[#131D2D] text-[#0A2540] dark:text-[#F59E0B] shadow-2xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Write</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("preview")}
            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === "preview"
                ? "bg-white dark:bg-[#131D2D] text-[#0A2540] dark:text-[#F59E0B] shadow-2xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
        </div>
      </div>

      {/* Optional Banner Image URL or Upload Drawer */}
      {showFlyerInput && viewMode === "edit" && (
        <div className="px-3 sm:px-4 py-3 bg-amber-50/60 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="url"
            value={flyerUrlInput}
            onChange={(e) => setFlyerUrlInput(e.target.value)}
            placeholder="Paste optional banner image URL (https://...) or upload image"
            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none focus:border-[#F59E0B]"
          />
          <div className="flex items-center gap-2">
            <label className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
              <UploadCloud className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>{uploadingBanner ? "Uploading..." : "Upload Image"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                disabled={uploadingBanner}
                onChange={handleUploadBannerImage}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={handleSaveFlyerUrl}
              className="px-3 py-2 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B] text-white dark:text-[#0A2540] text-xs font-bold cursor-pointer"
            >
              Apply
            </button>
            {flyerImage && (
              <button
                type="button"
                onClick={() => {
                  onChangeFlyerImage(undefined);
                  setFlyerUrlInput("");
                  setShowFlyerInput(false);
                }}
                className="px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-bold cursor-pointer"
              >
                Remove
              </button>
            )}
          </div>
        </div>
      )}
      {uploadError && (
        <div className="px-4 py-2 bg-red-50 dark:bg-red-950/40 border-b border-red-200 dark:border-red-900 text-xs font-semibold text-red-700 dark:text-red-300 flex items-center justify-between gap-2">
          <span>{uploadError}</span>
          <button type="button" onClick={() => setUploadError(null)} className="cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Body */}
      {viewMode === "edit" ? (
        <div className="p-3 sm:p-4 space-y-3">
          {flyerImage && (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 max-h-48">
              <img src={flyerImage} alt="Job Banner" className="w-full h-44 object-cover" />
              <button
                type="button"
                onClick={() => onChangeFlyerImage(undefined)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                title="Remove banner"
                aria-label="Remove banner"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <textarea
            ref={textareaRef}
            rows={12}
            value={description}
            onChange={(e) => onChangeDescription(e.target.value)}
            placeholder="Write role overview, key expectations, compensation notes, and how candidates should prepare..."
            className="w-full p-3 sm:p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 text-slate-900 dark:text-white text-xs sm:text-sm leading-relaxed outline-none focus:border-[#0A2540] dark:focus:border-[#F59E0B] resize-y min-h-[260px]"
          />

          {attachments.length > 0 && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Paperclip className="w-3.5 h-3.5" />
                Attached Circulars ({attachments.length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {attachments.map((att) => (
                  <div
                    key={att.id}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-[#0A2540] dark:text-[#F59E0B] shrink-0" />
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {att.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeAttachments(attachments.filter((item) => item.id !== att.id))
                      }
                      className="p-1 text-slate-400 hover:text-red-500 cursor-pointer shrink-0"
                      title="Remove attachment"
                      aria-label={`Remove ${att.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-4 sm:p-6 space-y-4 min-h-[280px]">
          {flyerImage && (
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <img src={flyerImage} alt="Job Banner" className="w-full max-h-64 object-cover" />
            </div>
          )}
          {description.trim() ? (
            <RichDocumentRenderer content={description} />
          ) : (
            <p className="text-xs text-slate-400 italic">Nothing written yet.</p>
          )}
        </div>
      )}

      {/* Clean Footer */}
      <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <span>Supports Markdown (# headings, **bold**, • bullets)</span>
        <span>
          {wordCount} words • {charCount} chars
        </span>
      </div>
    </div>
  );
}
