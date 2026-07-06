// editPostedVehicle
import { FormState } from "./type";

//  Extract a file path used by your backend from a full URL.
export function extractFilePath(url?: string | null): string {
  if (!url) return "";
  return url.replace(/^https?:\/\/[^/]+/, "").replace(/^\/Web-Media/, "");
}

// Compare original values (loaded from server) with current form to detect changes. original must be object with keys: Amount, OdometerReading, Description, VideoUrl
export function isFormChanged(
  original: {
    Amount: number;
    OdometerReading: number;
    Description: string;
    VideoUrl: string | null;
  } | null,
  form?: FormState
): boolean {
  if (!original) return true;
  const f = form ?? ({} as FormState);

  if (original.Amount !== (f.price ?? 0)) return true;
  if (original.OdometerReading !== (f.odometer ?? 0)) return true;
  if ((original.Description || "") !== (f.description || "")) return true;
  if (f.video instanceof File) return true;

  const currentVideoUrl = typeof f.video === "string" ? f.video || null : null;
  const origVideoUrl = original.VideoUrl ?? null;
  if (origVideoUrl !== currentVideoUrl) return true;

  return false;
}

//  Build a local FormState object from API vehicle record (safe defaults).Use this when you receive API data and want to populate the form.

export function buildFormFromApi(apiVehicle: any): FormState {
  return {
    price: apiVehicle?.amount ?? 0,
    odometer: apiVehicle?.odometerReading ?? 0,
    description: apiVehicle?.description ?? "",
    images: [],
    video: apiVehicle?.videoUrl ?? null,
  };
}



// vehicleMediaForm file

export async function compressImageClient(
  file: File,
  opts: { maxWidth?: number; maxHeight?: number; quality?: number } = {}
): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  const maxW = opts.maxWidth ?? 1600;
  const maxH = opts.maxHeight ?? 1600;
  const quality = typeof opts.quality === "number" ? opts.quality : 0.65;

  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      maxW / Math.max(bitmap.width || maxW, bitmap.height || maxW),
      maxH / Math.max(bitmap.width || maxH, bitmap.height || maxH)
    );
    const w = Math.max(1, Math.round((bitmap.width || maxW) * scale));
    const h = Math.max(1, Math.round((bitmap.height || maxH) * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();

    const blob: Blob | null = await new Promise((res) =>
      canvas.toBlob(res, "image/webp", quality)
    );
    if (!blob) return file;
    const name = file.name.replace(/\.[^/.]+$/, "") + ".webp";
    return new File([blob], name, {
      type: blob.type,
      lastModified: Date.now(),
    });
  } catch (err) {
    console.warn("compressImageClient failed, returning original file", err);
    return file;
  }
}

// vehicleMediaUtils.ts

export const COMPRESS_ENDPOINT = "/api/panel/compress";
export const MAX_SECONDS = 60;
export const SHOULD_COMPRESS_SIZE_BYTES = 10 * 1024 * 1024;
export const COMPRESS_TIMEOUT_MS = 2 * 60 * 1000;

/** helper to extract internal api path from returned URL */
export const getApiPath = (u?: string | null): string | null => {
  if (!u) return null;
  try {
    const pathname = new URL(u).pathname;
    const idxVideo = pathname.indexOf("/video/");
    if (idxVideo !== -1) return pathname.substring(idxVideo);
    const idxImages = pathname.indexOf("/images/");
    if (idxImages !== -1) return pathname.substring(idxImages);
    return pathname || u;
  } catch {
    const idxVideo = u.indexOf("/video/");
    if (idxVideo !== -1) return u.substring(idxVideo);
    const idxImages = u.indexOf("/images/");
    if (idxImages !== -1) return u.substring(idxImages);
    return u;
  }
};

export async function fetchWithTimeout(
  input: RequestInfo,
  init: RequestInit & { timeoutMs?: number } = {}
) {
  const timeoutMs = init.timeoutMs ?? 60_000;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(input, { ...init, signal: controller.signal });
    return resp;
  } finally {
    clearTimeout(id);
  }
}

/** probe duration for local video file */
export async function probeVideoDuration(
  file: File,
  timeoutMs = 10000
): Promise<number | null> {
  try {
    const probeUrl = URL.createObjectURL(file);
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.muted = true;
    probe.playsInline = true;
    probe.src = probeUrl;
    document.body.appendChild(probe);

    const dur = await new Promise<number | null>((resolve) => {
      let finished = false;
      const cleanup = () => {
        try {
          probe.pause();
        } catch {}
        try {
          probe.remove();
        } catch {}
        try {
          URL.revokeObjectURL(probeUrl);
        } catch {}
      };
      const done = (val: number | null) => {
        if (finished) return;
        finished = true;
        cleanup();
        resolve(val);
      };
      probe.onloadedmetadata = () => {
        const d = probe.duration;
        done(isFinite(d) ? d : null);
      };
      probe.onerror = () => done(null);
      setTimeout(() => done(null), timeoutMs);
    });

    return dur;
  } catch {
    return null;
  }
}
