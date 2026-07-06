
// dealer header type 
export interface DealerSectionHeaderProps {
  title: string;
  description: string;
}

export type Category = {
  id: string;
  name: string;
};

export type Brand = {
  id: string;
  name: string;
  categoryId: string;
};

export type City = {
  id: string;
  name: string;
};

export type SearchFilters = {
  categoryId: string;
  brandId: string;
  cityId: string;
  query: string;
};

// city type 
export type ImageCityType = {
  city: string;
  img: string;
};

// category type 
export type Categorydata = {
  id: string;
  name: string;
  imagePath: string;
};
// brands type 
export interface Brandlists {
  id: number;
  name: string;
  logo: string;
}


// nearby cities type 
 export interface Citynearby {
  id: number;
  name: string;
}
// dealers card type 
export interface Dealer {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  detailsUrl: string;
  mapUrl: string;
}

export interface Showroom {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  mapUrl: string;
}