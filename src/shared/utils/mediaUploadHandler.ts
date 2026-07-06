import toast from "react-hot-toast";
import { uploadMediaService } from "@/shared/services/mediaUpload.service";
import { IntentKey } from "@/shared/constants";

interface MediaUploadHandlerParams {
  userId: string;
  intentKey: IntentKey; // short key like "USED"
  tempId: string;
  files: File[];
  successMessage?: string;
}

interface MediaUploadResult {
  success: boolean;
  tempId?: string;
  tempKeys?: string[];
  status?: number;
  isNetworkError?: boolean;
}

export const mediaUploadHandler = async ({
  userId,
  intentKey,
  tempId,
  files,
  successMessage = "Files uploaded successfully",
}: MediaUploadHandlerParams): Promise<MediaUploadResult> => {
  let toastId: string | undefined;

  try {
    toastId = toast.loading("Uploading files… 0%", {
      position: "top-center",
    });

    const result = await uploadMediaService({
      userId,
      intentKey,
      tempId,
      files,
      onProgress: (percent) => {
        toast.loading(`Uploading files… ${percent}%`, {
          id: toastId,
          position: "top-center",
        });
      },
    });

    toast.success(successMessage, {
      id: toastId,
      position: "top-center",
    });

    return {
      success: true,
      tempId: result.tempId,
      tempKeys: result.tempKeys,
    };
  } catch (error: any) {
    if (toastId) toast.dismiss(toastId);

    let errorMessage = "Something went wrong";
    let status: number | undefined;
    let isNetworkError = false;

    if (error instanceof TypeError) {
      // fetch network error
      errorMessage = "Network error. Please try again.";
      isNetworkError = true;
    } else if (error?.message) {
      errorMessage = error.message;
    }

    toast.error(errorMessage, {
      position: "top-center",
    });

    return {
      success: false,
      status,
      isNetworkError,
    };
  }
};
