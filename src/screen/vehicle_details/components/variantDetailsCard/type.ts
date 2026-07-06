import showToast from "@/shared/utils/toast";
import { VariantOption } from "../emi_calculator/types";

export type WishlistProps = {
  isLoggedIn: boolean;
  liked: boolean;
  setLiked: React.Dispatch<React.SetStateAction<boolean>>;
  slug: string;
  addToWishList: any;
  removeFromWishList: any;
  promptLogin: (msg: string) => void;
};

export type ShareProps = {
  isLoggedIn: boolean;
  promptLogin: (msg: string) => void;
  showToast: typeof showToast;
};

export type VaraintDetailsCardProps = {
  slug: string;
  isLoading: boolean;
  title: string;
  price?: string | null;
  bodyType: string;
  fuelType: string;
  transmission: string;
  views: number;
  onBestOffer: () => void;
  onGetOnRoadPrice: string;
  isInWishList: boolean;
  variants?: any[];
  onChangeVariant: (variantId: string) => void;
};
