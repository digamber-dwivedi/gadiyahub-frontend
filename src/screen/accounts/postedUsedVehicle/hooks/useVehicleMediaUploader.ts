import { useState } from "react";
import showToast from "@/shared/utils/toast";
import {
  uploadFilesService,
  UploadResult,
} from "@/redux/services/uploadFilesService";

import {
  compressImageClient,
  COMPRESS_ENDPOINT,
  MAX_SECONDS,
  SHOULD_COMPRESS_SIZE_BYTES,
  COMPRESS_TIMEOUT_MS,
  getApiPath,
  fetchWithTimeout,
  probeVideoDuration,
} from "../utils";
import { FormShape, UploadProgressMap } from "../type";

export function useVehicleMediaUploader(params: {
  form: FormShape;
  setForm: (f: FormShape) => void;
  onSave: (updatedForm: FormShape) => Promise<any> | any;
}) {
  const { form, setForm, onSave } = params;

  const [uploading, setUploading] = useState(false);
  const [progressMap, setProgressMap] = useState<UploadProgressMap>({});

  const handleSaveAll = async () => {
    const currentImages = Array.isArray(form.images) ? form.images : [];
    const imageFiles: File[] = [];
    const fileIndices: number[] = [];

    currentImages.forEach((item: string | File, idx: number) => {
      if (item instanceof File) {
        imageFiles.push(item);
        fileIndices.push(idx);
      }
    });

    if (imageFiles.length === 0 && !(form.video instanceof File)) {
      // Nothing to upload
      const newForm = { ...form };
      setForm(newForm);
      await Promise.resolve(onSave(newForm));
      return;
    }

    setUploading(true);
    try {
      // compress images client-side
      const compressedImages = await Promise.all(
        imageFiles.map(async (f) => {
          try {
            return await compressImageClient(f, {
              maxWidth: 1600,
              maxHeight: 1600,
              quality: 0.65,
            });
          } catch {
            return f;
          }
        }),
      );

      // upload images
      let uploadedImagePaths: string[] = [];
      if (compressedImages.length > 0) {
        const results: UploadResult[] = await uploadFilesService(
          compressedImages,
          "o-vec",
          (fileName, percent) =>
            setProgressMap((p) => ({ ...p, [fileName]: percent })),
        );
        uploadedImagePaths = results.map((r) =>
          r.success && r.url ? (getApiPath(r.url) ?? r.url) : "",
        );
      }

      // replace file entries with uploaded paths
      const newImagesArray = [...currentImages];
      for (let i = 0; i < uploadedImagePaths.length; i++) {
        const apiPath = uploadedImagePaths[i];
        const idx = fileIndices[i];
        if (idx != null && apiPath) newImagesArray[idx] = apiPath;
      }

      // handle video if it's a File
      let newVideoValue: string | File | null = form.video ?? null;

      if (form.video && form.video instanceof File) {
        let fileToUpload: File = form.video;
        const duration = await probeVideoDuration(fileToUpload);
        const needsTrim = duration === null ? true : duration > MAX_SECONDS;
        let serverTrimRequested = false;

        if (needsTrim) {
          try {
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
              if (compressedUrl) {
                try {
                } catch {
                  console.log("error");
                }
              }
            } else {
              showToast.error(
                `Compressor failed (${resp.status}). Uploading local file.`,
              );
            }
          } catch (err: any) {
            if (err?.name === "AbortError")
              showToast.error("Compressor timed out; uploading local file.");
            else
              showToast.error(
                "Compressor request failed; uploading local file.",
              );
          }
        }

        const videoResults = await uploadFilesService(
          [fileToUpload],
          "o-vec",
          (name, percent) => setProgressMap((p) => ({ ...p, [name]: percent })),
        );
        const first = videoResults[0];
        if (first && first.success && first.url)
          newVideoValue = getApiPath(first.url) ?? first.url;
        else {
          showToast.error("Video upload failed");
          newVideoValue = fileToUpload;
        }
      }

      const newForm = { ...form, images: newImagesArray, video: newVideoValue };
      setForm(newForm);

      await Promise.resolve(onSave(newForm));
      showToast.success("All media uploaded and saved");
      setProgressMap({});
    } catch (err) {
      console.error("upload error", err);
      showToast.error("Upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  };

  return {
    handleSaveAll,
    uploading,
    progressMap,
    setProgressMap,
  };
}
