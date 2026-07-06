import showToast from "@/shared/utils/toast";
import { ShareProps, WishlistProps } from "./type";

export const handleWishlistToggleUtil = async ({
  isLoggedIn,
  liked,
  setLiked,
  slug,
  addToWishList,
  removeFromWishList,
  promptLogin,
}: WishlistProps) => {
  if (!isLoggedIn) {
    promptLogin(
      "You are not logged in. Please log in to add items to your Wishlist."
    );
    return;
  }

  const apiCall = liked
    ? removeFromWishList({ variantId: slug })
    : addToWishList({ variantId: slug });

  try {
    const response = await apiCall;
    const success = response?.data?.succeeded;
    const message = response?.data?.message?.[0];

    if (success) {
      setLiked(!liked);
      showToast.success(
        message || (liked ? "Removed from Wishlist" : "Added to Wishlist")
      );
    } else {
      const errorMsg =
        (response as any)?.error?.data?.messages?.[0] || "Operation failed";
      showToast.error(errorMsg);
    }
  } catch {
    showToast.error("Something went wrong");
  }
};
export const handleShareUtil = ({
  isLoggedIn,
  promptLogin,
  showToast,
}: ShareProps) => {
  if (!isLoggedIn) {
    promptLogin("You are not logged in. Please log in to share this vehicle.");
    return;
  }

  const shareUrl = window.location.href;

  if (navigator.share) {
    navigator
      .share({ title: "Check out this vehicle!", url: shareUrl })
      .catch(() => showToast.error("Sharing failed"));
  } else {
    navigator.clipboard
      .writeText(shareUrl)
      .then(() => showToast.success("Link copied to clipboard!"))
      .catch(() => showToast.error("Failed to copy link"));
  }
};
