import { IntentKey } from "@/shared/constants";
import { uploadWithProgress } from "./uploadWithProgress";

export interface UploadMediaParams {
  userId: string;
  intentKey: IntentKey; // 👈 short key like "USED"
  tempId: string;
  files: File[];
  onProgress?: (percent: number) => void;
}

interface UploadUrlResponse {
  uploads: {
    uploadUrl: string;
    tempKey: string;
  }[];
}

export async function uploadMediaService({
  userId,
  intentKey,
  tempId,
  files,
  onProgress,
}: UploadMediaParams) {
  if (!files || !files.length) {
    throw new Error("No files provided");
  }

  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
  let uploadedBytes = 0;

  const res = await fetch("/api/media-upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId,
      intentKey,
      tempId,
      files: files.map((file) => ({
        mediaType: file.type.startsWith("image")
          ? "image"
          : file.type.startsWith("video")
            ? "video"
            : file.type.startsWith("audio")
              ? "audio"
              : "document",
        contentType: file.type,
      })),
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch upload URLs");
  }

  const data: UploadUrlResponse = await res.json();

  for (let i = 0; i < data.uploads.length; i++) {
    await uploadWithProgress(
      data.uploads[i].uploadUrl,
      files[i],
      (loaded: number) => {
        const current = uploadedBytes + loaded;
        const percent = Math.min(100, Math.round((current / totalBytes) * 100));
        onProgress?.(percent);
      },
    );

    uploadedBytes += files[i].size;
  }

  return {
    tempId: `new-vehicle-${tempId}`,
    tempKeys: data.uploads.map((u) => u.tempKey),
  };
}
