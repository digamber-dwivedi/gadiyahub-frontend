import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import {
  uploadFilesService,
  UploadResult,
} from "@/redux/services/uploadFilesService";
import showToast from "@/shared/utils/toast";
import { fetchUrlAsFile, trimVideoClient } from "./mediaUtils";

const MAX_IMAGES = 15;
const COMPRESS_ENDPOINT = "/api/panel/compress";
const MAX_SECONDS = 60;
const SHOULD_COMPRESS_SIZE_BYTES = 10 * 1024 * 1024;
const COMPRESS_TIMEOUT_MS = 2 * 60 * 1000;

export type UploadProgressMap = Record<string, number>;

async function fetchWithTimeout(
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

const getApiPath = (u?: string | null): string | null => {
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

export function useMediaUpload({
  formData,
  setFormData,
}: {
  formData: any;
  setFormData: (f: any) => void;
}) {
  const [images, setImages] = useState<File[]>([]);
  const [compressedImages, setCompressedImages] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | undefined>();
  const [uploadProgress, setUploadProgress] = useState<UploadProgressMap>({});
  const [isUploadingOnNext, setIsUploadingOnNext] = useState(false);
  const [isCompressingVideo, setIsCompressingVideo] = useState(false);
  const [finalBytes, setFinalBytes] = useState<number | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [isSequencing, setIsSequencing] = useState(false);
  const [sequenceOrder, setSequenceOrder] = useState<number[]>([]);

  const cameraRef = useRef<HTMLInputElement | null>(null);
  const galleryRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const prevVideoPreviewRef = useRef<string | undefined>(undefined);

  // cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      imagePreviews.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      });
      try {
        if (prevVideoPreviewRef.current)
          URL.revokeObjectURL(prevVideoPreviewRef.current);
      } catch {}
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // update previews & normalize VideoUrl in formData when images/video/uploadedUrl changes
  useEffect(() => {
    // build image previews (revoke previous first)
    const imageUrls = images.map((f) => URL.createObjectURL(f));
    imagePreviews.forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {}
    });
    setImagePreviews(imageUrls);

    // video preview
    if (prevVideoPreviewRef.current) {
      try {
        URL.revokeObjectURL(prevVideoPreviewRef.current);
      } catch {}
      prevVideoPreviewRef.current = undefined;
    }
    const vUrl = video ? URL.createObjectURL(video) : undefined;
    if (vUrl) prevVideoPreviewRef.current = vUrl;
    setVideoPreview(vUrl);

    // normalize VideoUrl in formData to API path (if uploaded)
    setFormData((p: any) => {
      const resolved = uploadedUrl ?? p?.VideoUrl;
      const apiPath = getApiPath(resolved) ?? resolved;
      return { ...p, VideoUrl: apiPath };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, video, uploadedUrl]);

  // compress image client-side to webp (simple)
  const compressImageLocal = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) return file;
    try {
      const bitmap = await createImageBitmap(file);
      const maxDim = 1280;
      const scale = Math.min(
        1,
        maxDim / Math.max(bitmap.width || maxDim, bitmap.height || maxDim)
      );
      const w = Math.max(1, Math.round((bitmap.width || maxDim) * scale));
      const h = Math.max(1, Math.round((bitmap.height || maxDim) * scale));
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
        canvas.toBlob(res, "image/webp", 0.75)
      );
      if (!blob) return file;
      return new File([blob], file.name.replace(/\.[^/.]+$/, "") + ".webp", {
        type: blob.type,
        lastModified: Date.now(),
      });
    } catch (err) {
      console.warn("compressImageLocal failed", err);
      return file;
    }
  }, []);

  const compressOnSelect = useCallback(
    async (files: File[]) => {
      if (!files.length) return;
      const slice = files.slice(0, MAX_IMAGES);
      setImages((prev) => {
        const combined = [...prev, ...slice].slice(0, MAX_IMAGES);
        return combined;
      });

      const compressedBatch: File[] = [];
      for (const f of slice) {
        try {
          const c = await compressImageLocal(f);
          compressedBatch.push(c);
        } catch {
          compressedBatch.push(f);
        }
      }
      setCompressedImages((prev) => {
        const combined = [...prev, ...compressedBatch].slice(0, MAX_IMAGES);
        return combined;
      });
    },
    [compressImageLocal]
  );

  const onSelectFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      compressOnSelect(Array.from(files));
    },
    [compressOnSelect]
  );

  const triggerInput = useCallback((type: "camera" | "gallery") => {
    if (type === "camera") cameraRef.current?.click();
    else galleryRef.current?.click();
  }, []);

  // video selection -> optional client trim -> optional server compress -> upload
  const handleVideoSelect = useCallback(
    async (file: File | null) => {
      if (!file) return;
      // revoke previous preview
      try {
        if (prevVideoPreviewRef.current)
          URL.revokeObjectURL(prevVideoPreviewRef.current);
      } catch {}
      const localPreviewUrl = URL.createObjectURL(file);
      prevVideoPreviewRef.current = localPreviewUrl;
      setVideoPreview(localPreviewUrl);
      setVideo(file);
      setUploadedUrl(null);
      setFinalBytes(null);

      // probe duration
      let duration: number | null = null;
      try {
        const probeUrl = URL.createObjectURL(file);
        const probe = document.createElement("video");
        probe.preload = "metadata";
        probe.muted = true;
        probe.playsInline = true;
        probe.src = probeUrl;
        document.body.appendChild(probe);
        duration = await new Promise<number | null>((resolve) => {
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
          setTimeout(() => done(null), 10000);
        });
      } catch {
        duration = null;
      }

      const needsTrim = duration === null ? true : duration > MAX_SECONDS;
      setIsCompressingVideo(true);

      try {
        let fileToUpload = file;
        let serverTrimRequested = false;

        if (needsTrim) {
          try {
            const trimmed = await trimVideoClient(file, MAX_SECONDS);
            if (trimmed.size < file.size) {
              fileToUpload = trimmed;
              try {
                if (prevVideoPreviewRef.current)
                  URL.revokeObjectURL(prevVideoPreviewRef.current);
              } catch {}
              const trimmedUrl = URL.createObjectURL(trimmed);
              prevVideoPreviewRef.current = trimmedUrl;
              setVideoPreview(trimmedUrl);
              setVideo(trimmed);
              setFinalBytes(trimmed.size);
            } else {
              showToast?.success?.(
                `Video > ${MAX_SECONDS}s. Client trim unavailable — will request server-side trim.`
              );
              serverTrimRequested = true;
            }
          } catch {
            serverTrimRequested = true;
          }
        }

        const shouldCallCompressor =
          serverTrimRequested ||
          fileToUpload.size >= SHOULD_COMPRESS_SIZE_BYTES;

        if (shouldCallCompressor) {
          const fd = new FormData();
          fd.append("video", fileToUpload);
          if (serverTrimRequested)
            fd.append("trimSeconds", String(MAX_SECONDS));
          fd.append("compressOnly", serverTrimRequested ? "false" : "true");

          try {
            const resp = await fetchWithTimeout(COMPRESS_ENDPOINT, {
              method: "POST",
              body: fd,
              timeoutMs: COMPRESS_TIMEOUT_MS,
            });

            if (resp.ok) {
              let json: any = null;
              try {
                json = await resp.json();
              } catch {}
              const compressedUrl: string | undefined =
                json?.compressedUrl ?? json?.compressed_url ?? json?.url;
              const compObj =
                json?.compressedSize ??
                json?.compressed_size ??
                json?.compressed ??
                json?.size ??
                null;
              const compBytes =
                compObj?.bytes ?? compObj?.size ?? compObj ?? null;
              if (typeof compBytes === "number") setFinalBytes(compBytes);

              if (compressedUrl) {
                try {
                  const fetched = await fetchUrlAsFile(compressedUrl);
                  fileToUpload = fetched;
                  setVideo(fetched);
                  try {
                    if (prevVideoPreviewRef.current)
                      URL.revokeObjectURL(prevVideoPreviewRef.current);
                  } catch {}
                  const cmpUrl = URL.createObjectURL(fetched);
                  prevVideoPreviewRef.current = cmpUrl;
                  setVideoPreview(cmpUrl);
                } catch (err) {
                  console.warn(
                    "Failed to fetch compressedUrl; continuing with local file",
                    err
                  );
                }
              }
            } else {
              showToast?.error?.(
                `Compressor failed (${resp.status}). Uploading local file.`
              );
            }
          } catch (err: any) {
            if (err?.name === "AbortError") {
              showToast?.error?.("Compressor timed out; uploading local file.");
            } else {
              showToast?.error?.(
                "Compressor request failed; uploading local file."
              );
            }
          }
        }

        // upload video
        const results: UploadResult[] = await uploadFilesService(
          [fileToUpload],
          "o-vec",
          (fileName, percent) =>
            setUploadProgress((p) => ({ ...p, [fileName]: percent }))
        );

        const first = results[0];
        if (!first || !first.success || !first.url) {
          setIsCompressingVideo(false);
          return;
        }

        const apiPath = getApiPath(first.url) ?? first.url;
        setUploadedUrl(apiPath);
        setFormData((prev: any) => ({
          ...prev,
          VideoUrl: apiPath,
          VideoUploaded: true,
        }));
        setFinalBytes(fileToUpload.size);
        setIsCompressingVideo(false);
      } catch (err) {
        console.error("handleVideoSelect error", err);
        setIsCompressingVideo(false);
      }
    },
    [setFormData]
  );

  // upload compressed images and update formData.Images with API paths
  const uploadImagesOnNext = useCallback(async () => {
    if (compressedImages.length === 0) {
      return { success: true, uploadedPaths: [] as string[] };
    }
    setIsUploadingOnNext(true);
    setUploadProgress((p) => {
      const copy = { ...p };
      compressedImages.forEach((f) => (copy[f.name] = 0));
      return copy;
    });

    try {
      const folderPath = "o-vec";
      const results: UploadResult[] = await uploadFilesService(
        compressedImages,
        folderPath,
        (fileName, percent) =>
          setUploadProgress((p) => ({ ...p, [fileName]: percent }))
      );

      const rawUrls = results
        .filter((r) => r.success && r.url)
        .map((r) => r.url as string);
      const apiPaths = rawUrls.map((u) => {
        const p = getApiPath(u);
        return p ?? u;
      });

      setFormData((prev: any) => ({
        ...prev,
        Images: [...(prev?.Images || []), ...apiPaths],
      }));

      setUploadProgress((p) => {
        const copy = { ...p };
        results.forEach((r) => {
          if (r.success && r.fileName) copy[r.fileName] = 100;
        });
        return copy;
      });

      setIsUploadingOnNext(false);
      return { success: true, uploadedPaths: apiPaths };
    } catch (err) {
      console.error("uploadImagesOnNext failed", err);
      setIsUploadingOnNext(false);
      return { success: false, uploadedPaths: [] as string[] };
    }
  }, [compressedImages, setFormData]);

  const handleDelete = useCallback(
    (index: number) => {
      const file = images[index];
      setImages((prev) => prev.filter((_, i) => i !== index));
      setCompressedImages((prev) => prev.filter((_, i) => i !== index));
      setUploadProgress((prev) => {
        const copy = { ...prev };
        if (file && copy[file.name] !== undefined) delete copy[file.name];
        return copy;
      });
      setFormData((prev: any) => {
        const prevUrls: string[] = prev?.Images || [];
        if (prevUrls.length >= images.length) {
          const newUrls = prevUrls.filter((_, i) => i !== index);
          return { ...prev, Images: newUrls };
        }
        return prev;
      });
    },
    [images, setFormData]
  );

  //  Sequencing helpers
  const sequenceMap = useMemo(() => {
    const m: Record<number, number> = {};
    sequenceOrder.forEach((idx, pos) => {
      m[idx] = pos;
    });
    return m;
  }, [sequenceOrder]);

  const onSequenceSelect = useCallback((index: number) => {
    setSequenceOrder((prev) => {
      if (!prev.includes(index)) return [...prev, index];
      return prev.filter((i) => i !== index);
    });
  }, []);

  const reorderImages = useCallback(
    (newOrder?: number[]) => {
      const orderToUse =
        Array.isArray(newOrder) && newOrder.length ? newOrder : sequenceOrder;
      if (!orderToUse || orderToUse.length === 0) {
        setSequenceOrder([]);
        setIsSequencing(false);
        return;
      }
      const uniqueValid = Array.from(
        new Set(
          orderToUse.filter(
            (i) => Number.isFinite(i) && i >= 0 && i < images.length
          )
        )
      );
      const orderedFiles = uniqueValid.map((i) => images[i]).filter(Boolean);
      const orderedCompressed = uniqueValid
        .map((i) => compressedImages[i])
        .filter(Boolean);

      // Find remaining indices that were not included, keep original order
      const remainingIndexes = images
        .map((_, idx) => idx)
        .filter((i) => !uniqueValid.includes(i));
      const finalImages = [
        ...orderedFiles,
        ...remainingIndexes.map((i) => images[i]),
      ].filter(Boolean);
      const finalCompressed = [
        ...orderedCompressed,
        ...remainingIndexes.map((i) => compressedImages[i]),
      ].filter(Boolean);

      setImages(finalImages);
      setCompressedImages(finalCompressed);
      setSequenceOrder([]);
      setIsSequencing(false);
    },
    [images, compressedImages, sequenceOrder]
  );

  const saveSequence = useCallback(() => {
    reorderImages(sequenceOrder);
  }, [reorderImages, sequenceOrder]);

  const handleImageClick = useCallback(
    (
      index: number,
      setter?: (i: number | null) => void,
      openSetter?: (v: boolean) => void
    ) => {
      if (setter && openSetter) {
        setter(index);
        openSetter(true);
      }
    },
    []
  );

  return {
    // state
    images,
    compressedImages,
    video,
    imagePreviews,
    videoPreview,
    uploadProgress,
    isUploadingOnNext,
    isCompressingVideo,
    finalBytes,
    uploadedUrl,
    // refs
    cameraRef,
    galleryRef,
    videoInputRef,
    // actions
    onSelectFiles,
    triggerInput,
    handleVideoSelect,
    uploadImagesOnNext,
    handleDelete,
    reorderImages,
    saveSequence,
    handleImageClick,
    // sequencing API
    isSequencing,
    setIsSequencing,
    sequenceOrder,
    setSequenceOrder,
    sequenceMap,
    onSequenceSelect,
    setUploadedUrl,
    setFinalBytes,
  } as any;
}
