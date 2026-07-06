import showToast from "@/shared/utils/toast";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";

// ✅ Login check wrapper
export const handleLoginCheck = (
  isLoggedIn: boolean,
  setLoginMessage: (msg: string) => void,
  setShowLoginPopup: (val: boolean) => void,
  message: string,
  action: () => void
) => {
  if (!isLoggedIn) {
    setLoginMessage(message);
    setShowLoginPopup(true);
  } else {
    action();
  }
};

// ✅ Wishlist toggle
export const handleWishlistToggle = async ({
  isLoggedIn,
  setLoginMessage,
  setShowLoginPopup,
  liked,
  setLiked,
  addToWishList,
  removeFromWishList,
  slug,
}: {
  isLoggedIn: boolean;
  setLoginMessage: (msg: string) => void;
  setShowLoginPopup: (val: boolean) => void;
  liked: boolean;
  setLiked: (val: boolean) => void;
  addToWishList: any;
  removeFromWishList: any;
  slug: string;
}) => {
  handleLoginCheck(
    isLoggedIn,
    setLoginMessage,
    setShowLoginPopup,
    "You are not logged in. Please log in to add items to your Wishlist.",
    async () => {
      try {
        const serviceCall = liked ? removeFromWishList : addToWishList;
        const response = await serviceCall({ slug });
        const succeeded = response?.data?.succeeded;
        const message = response?.data?.message[0];

        if (succeeded) {
          setLiked(!liked);
          showToast.success(
            message || (liked ? "Removed from Wishlist" : "Added to Wishlist")
          );
        } else {
          const errorMessage =
            (response as any)?.error?.data?.messages?.[0] ||
            "Failed to update Wishlist";
          showToast.error(errorMessage);
        }
      } catch {
        showToast.error("Something went wrong");
      }
    }
  );
};

// ✅ Share vehicle
export const handleShare = (
  isLoggedIn: boolean,
  setLoginMessage: (msg: string) => void,
  setShowLoginPopup: (val: boolean) => void
) => {
  handleLoginCheck(
    isLoggedIn,
    setLoginMessage,
    setShowLoginPopup,
    "You are not logged in. Please log in to share this vehicle.",
    shareVehicle
  );
};

// ✅ Actual share logic
export const shareVehicle = async () => {
  const shareUrl = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Check out this vehicle!",
        url: shareUrl,
      });
    } catch {
      showToast.error("Sharing failed");
    }
  } else {
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast.success("Link copied to clipboard!");
    } catch {
      showToast.error("Failed to copy link");
    }
  }
};

// ✅ Form submit
export const handleFormSubmit = async (
  values: any,
  data: any,
  submitUserForm: any
) => {
  const payload = {
    formDefinitionId: FORM_DEFINITION_IDS.VEHICLE_PRICE,
    submittedDataJson: JSON.stringify({
      name: values.fullName,
      email: values.email,
      address: values.address,
      vehicleName: data?.name,
    }),
    phoneNumber: values.phone,
    description: "",
  };

  try {
    const response = await submitUserForm(payload);
    if (response?.data?.succeeded) {
      showToast.success(
        response?.data?.message[0] || "Form submitted successfully"
      );
      return true;
    } else {
      showToast.error("Failed to submit form");
      return false;
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    showToast.error("Something went wrong");
    return false;
  }
};
export const isElectricCategory = (category?: string) => {
  if (!category) return false;

  // normalize: lowercase + remove extra spaces
  const value = category.toLowerCase().replace(/\s+/g, " ").trim();

  // ✅ Strong & safe electric patterns
  const electricPatterns: RegExp[] = [
    /\belectric\b/, // Electric
    /\belectric vehicle\b/, // Electric Vehicle
    /\belectric car\b/, // Electric Car
    /\bev\b/, // EV (word boundary)
    /\be-/, // E-Car, E-Bus
    /\belectric bus\b/,
    /\belectric truck\b/,
    /\belectric tractor\b/,
    /\belectric commercial\b/,
    /\be[-\s]?rickshaw\b/, // E-Rickshaw
  ];

  return electricPatterns.some((pattern) => pattern.test(value));
};
