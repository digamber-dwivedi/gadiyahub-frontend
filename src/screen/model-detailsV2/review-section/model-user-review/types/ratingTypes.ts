
export type TabItem = {
  label: string;
  value: string;
  count: number;
  activeBg: string;
  activeBorder: string;
};



export interface RatingBreakdown {
  stars: number;
  percentage: number;
}

export interface ProItem {
  label: string;
  percentage: number;
}

export interface ConItem {
  label: string;
  percentage: number;
}

export interface ReviewAuthor {
  name: string;
  location: string;
  reviews: number;
  followers: number;
  avatarColor: string;
  avatarInitials: string;
}

export interface ReviewTag {
  label: string;
}

export interface Review {
  id: string;

  author: {
    name: string;
    avatarInitials: string;
    avatarColor: string;
  };

  date: string;
  title?: string;
  body: string;

  helpfulCount: number;
  likeCount: number;

  ownershipYears?: number;

  pros: string[];
  cons: string[];
}

export interface OverallRating {
  score: number;
  totalRatings: number;
  breakdown: RatingBreakdown[];
}

export interface RatingPageData {
  productName: string;
  overallRating: OverallRating;
  pros: ProItem[];
  cons: ConItem[];
  reviews: Review[];
}