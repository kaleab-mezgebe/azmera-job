import { apiFetchRaw } from "@/lib/api";

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const EXT_TO_MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".doc": "application/msword",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

export function inferUploadMimeType(file: File): string {
  const raw = (file.type || "").trim().toLowerCase();
  if (raw && raw !== "application/octet-stream") {
    return raw;
  }
  const dotIdx = file.name.lastIndexOf(".");
  const ext = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : "";
  return EXT_TO_MIME[ext] || "application/pdf";
}

export interface UploadedFileResult {
  originalName: string;
  storedName?: string;
  sizeBytes?: number;
  sizeLabel: string;
  url: string;
}

export async function uploadFileToAzmera(
  file: File
): Promise<{ ok: true; file: UploadedFileResult } | { ok: false; error: string }> {
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "File size must be between 1 byte and 5 MB." };
  }

  let dataBase64 = "";
  try {
    dataBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => reject(new Error("Read failed"));
      reader.readAsDataURL(file);
    });
  } catch {
    return { ok: false, error: "Could not read selected file." };
  }

  if (!dataBase64) {
    return { ok: false, error: "Could not read selected file." };
  }

  try {
    const res = await apiFetchRaw("/api/uploads", {
      method: "POST",
      body: JSON.stringify({
        filename: file.name,
        mimeType: inferUploadMimeType(file),
        dataBase64,
      }),
    });
    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
      file?: UploadedFileResult;
    } | null;

    if (!res.ok || !data?.ok || !data.file?.url) {
      return {
        ok: false,
        error: data?.error || "File upload failed. Please check file format (PDF, DOCX, DOC, PNG, JPG, WEBP).",
      };
    }

    return {
      ok: true,
      file: {
        ...data.file,
        originalName: data.file.originalName || file.name,
        sizeLabel:
          data.file.sizeLabel ||
          (file.size > 1024 * 1024
            ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
            : `${Math.max(1, Math.round(file.size / 1024))} KB`),
      },
    };
  } catch {
    return { ok: false, error: "Network error uploading file. Please retry." };
  }
}
