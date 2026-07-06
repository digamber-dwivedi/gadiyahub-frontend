export interface ElectricCardProps {
  vehicle: {
    slug: string;
    categoryName?: string;
    variantId?: number;
    name?: string;
    maxPrice: number;
    minPrice: number;
    mileage?: string;
    cc?: string;
    imagePath?: string;
    totalVariants?: number;
    emi_StartFrom?: number;
  };
}

export interface NewCardProps {
  vehicle: {
    slug: string;
    variantId?: number;
    variantSlug?: string;
    name?: string;
    categoryName: string;
    priceRange?: string;
    milage?: string;
    cc?: string;
    imagePath?: string;
    totalVariants?: number;
    maxPrice?: number;
    minPrice?: number;
    emi_StartFrom?: number;
  };
}

export interface UsedCardProps {
  vehicle: {
    id: string | number;
    makerModel?: string;
    year?: string;
    odometerReading?: string;
    fuelType?: string;
    bodyType?: string;
    owner?: string;
    amount?: number;
    cityName?: string;
    districtName?: string;
    stateName?: string;
    imageUrl?: string;
    manufacturingDateFormatted?: number;
  };
}
