import { getAuthToken } from "@/shared/utils/getToken";

export type FileType = 1 | 2;

export type UploadResult = {
  id: string;
  success: boolean;
  url?: string;
  fileName: string;
  fileType: FileType;
  error?: string;
  progress?: number;
  serverResponse?: any;
};

const FINAL_UPLOAD_API = "https://gadiyadekhe.com/api-node/files/upload";

function genId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export async function uploadFilesService(
  files: File[],
  folderPath = "o-vec",
  onProgress?: (fileName: string, percent: number) => void
): Promise<UploadResult[]> {
  const token = await getAuthToken();
  if (!files || files.length === 0) return [];
  const fileIds = files.map(() => genId());

  // initial results array (one entry per file)
  const results: UploadResult[] = files.map((f, i) => {
    const isImage =
      (f.type && f.type.startsWith("image/")) ||
      /\.(jpe?g|png|gif|webp|jfif)$/i.test(f.name);
    const ft: FileType = isImage ? 1 : 2;
    return {
      id: fileIds[i],
      success: false,
      fileName: f.name,
      fileType: ft,
      progress: 0,
    };
  });

  // build FormData - send arrays with [] so backend receives them as arrays
  const form = new FormData();
  form.append("folderPath", folderPath);
  files.forEach((file, idx) => {
    form.append("files", file, file.name);
    const isImage =
      (file.type && file.type.startsWith("image/")) ||
      /\.(jpe?g|png|gif|webp|jfif)$/i.test(file.name);
    const fileType: FileType = isImage ? 1 : 2;
    form.append("fileTypes", String(fileType));
    // form.append("originalFileNames[]", file.name);
  });

  return await new Promise<UploadResult[]>((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", FINAL_UPLOAD_API, true);
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    // compute sizes for per-file progress distribution
    const sizes = files.map((f) => f.size || 0);
    const totalBytes = sizes.reduce((a, b) => a + b, 0);

    xhr.upload.onprogress = (ev) => {
      if (!ev.lengthComputable) {
        // fallback: set incremental 0..100 proportionally by index (not ideal)
        files.forEach((f) => onProgress?.(f.name, 0));
        return;
      }
      const loaded = ev.loaded;
      let bytesSeen = 0;
      for (let i = 0; i < files.length; i++) {
        const fileSize = sizes[i];
        const fileStart = bytesSeen;
        const fileLoaded = Math.max(0, Math.min(fileSize, loaded - fileStart));
        const percent = fileSize > 0 ? Math.round((fileLoaded / fileSize) * 100) : 100;
        results[i].progress = percent;
        onProgress?.(files[i].name, percent);
        bytesSeen += fileSize;
      }
      if (loaded >= totalBytes) {
        files.forEach((f, idx) => {
          results[idx].progress = 100;
          onProgress?.(f.name, 100);
        });
      }
    };

    xhr.onload = () => {
      let parsed: any = null;
      try {
        parsed = xhr.responseText ? JSON.parse(xhr.responseText) : null;
      } catch {
        parsed = xhr.responseText;
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        const uploadedUrlsArray: (string | undefined)[] =
          (Array.isArray(parsed?.uploadedUrls) && parsed.uploadedUrls) ||
          (Array.isArray(parsed?.data?.urls) && parsed.data.urls) ||
          (parsed?.data && Array.isArray(parsed.data)
            ? parsed.data.map((d: any) => d.url || d)
            : undefined) ||
          undefined;

        // If we have an array, map to files by index
        if (uploadedUrlsArray && uploadedUrlsArray.length >= files.length) {
          for (let i = 0; i < files.length; i++) {
            results[i] = {
              ...results[i],
              success: true,
              url: uploadedUrlsArray[i],
              serverResponse: parsed,
              progress: 100,
            };
          }
        } else {
          // fallback: if single url provided, assign that to each file (or derive from server)
        const singleUrl =
            parsed?.url ??
            parsed?.uploadedUrl ??
            (Array.isArray(parsed?.uploadedUrls)
              ? parsed.uploadedUrls[0]
              : undefined);
          for (let i = 0; i < files.length; i++) {
            results[i] = {
              ...results[i],
              success: true,
              url: singleUrl,
              serverResponse: parsed,
              progress: 100,
            };
          }
        }

          resolve(results);
      } else {
        // HTTP error - mark all as failed with message
      const errMsg = parsed?.message ?? `HTTP ${xhr.status}`;
      for (let i = 0; i < files.length; i++) {
        results[i] = {
          ...results[i],
          success: false,
          error: errMsg,
          serverResponse: parsed,
          progress: results[i].progress ?? 0,
        };
      }
      resolve(results);
      }
    };

    xhr.onerror = () => {
      for (let i = 0; i < files.length; i++) {
        results[i] = {
          ...results[i],
          success: false,
          error: "Network error during upload",
          progress: results[i].progress ?? 0,
        };
      }
      resolve(results);
    };

    xhr.send(form);
  });
}
