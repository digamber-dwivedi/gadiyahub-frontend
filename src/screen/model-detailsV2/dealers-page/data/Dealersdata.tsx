import type {
  Brand,
  Brandlists,
  Category,
  Categorydata,
  City,
  Citynearby,
  Dealer,
  ImageCityType,
  Showroom,
} from "../types/Dealerstype";

export const categories: Category[] = [
  { id: "1", name: "Car" },
  { id: "2", name: "Bike" },
  { id: "3", name: "Truck" },
];

export const brands: Brand[] = [
  // Cars
  { id: "1", name: "Maruti Suzuki", categoryId: "1" },
  { id: "2", name: "Hyundai", categoryId: "1" },
  { id: "3", name: "Tata Motors", categoryId: "1" },

  // Bikes
  { id: "4", name: "Hero", categoryId: "2" },
  { id: "5", name: "Bajaj", categoryId: "2" },
  { id: "6", name: "Royal Enfield", categoryId: "2" },

  // Trucks
  { id: "7", name: "Ashok Leyland", categoryId: "3" },
  { id: "8", name: "Eicher", categoryId: "3" },
];

export const cities: City[] = [
  { id: "1", name: "Delhi" },
  { id: "2", name: "Mumbai" },
  { id: "3", name: "Jaipur" },
  { id: "4", name: "Bangalore" },
];

// city data with images for dealers by city section

export const imageCities: ImageCityType[] = [
  {
    city: "Delhi",
    img: "/assets/images/delhi_location_img.png",
  },
  {
    city: "Mumbai",
    img: "/assets/images/mumbai.png",
  },
  {
    city: "Shillong",
    img: "/assets/images/shillong_img.png",
  },
  {
    city: "Chennai",
    img: "/assets/images/chennai_location.png",
  },
  {
    city: "Delhi",
    img: "/assets/images/delhi_location_img.png",
  },
  {
    city: "Mumbai",
    img: "/assets/images/mumbai.png",
  },
  {
    city: "Shillong",
    img: "/assets/images/shillong_img.png",
  },
  {
    city: "Chennai",
    img: "/assets/images/chennai_location.png",
  },
  {
    city: "Delhi",
    img: "/assets/images/delhi_location_img.png",
  },
  {
    city: "Mumbai",
    img: "/assets/images/mumbai.png",
  },
  {
    city: "Shillong",
    img: "/assets/images/shillong_img.png",
  },
  {
    city: "Chennai",
    img: "/assets/images/chennai_location.png",
  },
  {
    city: "Delhi",
    img: "/assets/images/delhi_location_img.png",
  },
  {
    city: "Mumbai",
    img: "/assets/images/mumbai.png",
  },
  {
    city: "Shillong",
    img: "/assets/images/shillong_img.png",
  },
  {
    city: "Chennai",
    img: "/assets/images/chennai_location.png",
  },
];

// category data with images for dealers by category section

export const selectcategories: Categorydata[] = [
  { id: "1", name: "Car", imagePath: "car.png" },
  { id: "2", name: "Bike", imagePath: "bike.png" },
  { id: "3", name: "Scooter", imagePath: "scooter.png" },
  { id: "4", name: "Truck", imagePath: "truck.png" },
  { id: "5", name: "Bus", imagePath: "bus.png" },
  { id: "6", name: "Auto", imagePath: "auto.png" },
  { id: "7", name: "Electric", imagePath: "electric.png" },
  { id: "8", name: "Others", imagePath: "others.png" },
];

// brands data with images for dealers by brand section
export const brandsData: Brandlists[] = [
  {
    id: 1,
    name: "Maruti Suzuki",
    logo: "maruti.png",
  },
  {
    id: 2,
    name: "Hyundai",
    logo: "hyundai.png",
  },
  {
    id: 3,
    name: "Tata",
    logo: "tata.png",
  },
  {
    id: 4,
    name: "Mahindra",
    logo: "mahindra.png",
  },
];

// nearby cities data

export const nearbyCities: Citynearby[] = [
  { id: 1, name: "Muzaffarpur" },
  { id: 2, name: "Patna" },
  { id: 3, name: "Gaya" },
  { id: 4, name: "Darbhanga" },
  { id: 5, name: "Purnia" },
  { id: 6, name: "Bhagalpur" },
  { id: 7, name: "Ara" },
  { id: 8, name: "Samastipur" },
];

// dealers card data
export const dealers: Dealer[] = [
  {
    id: 1,
    name: "Dealer One",
    phone: "+1 415 555-0198",
    email: "dealer1@example.com",
    address: "123 Main Street, New Delhi",
    detailsUrl: "/dealer-detail",
    mapUrl: "https://maps.google.com/?q=New+Delhi",
  },
  {
    id: 2,
    name: "Dealer Two",
    phone: "+1 415 555-0123",
    email: "dealer2@example.com",
    address: "456 Market Road, New Delhi",
    detailsUrl: "/dealer-detail",
    mapUrl: "https://maps.google.com/?q=New+Delhi",
  },
  {
    id: 3,
    name: "Dealer Three",
    phone: "+1 415 555-0123",
    email: "dealer3@example.com",
    address: "456 Market Road, New Delhi",
    detailsUrl: "/dealer-detail",
    mapUrl: "https://maps.google.com/?q=New+Delhi",
  },
  {
    id: 4,
    name: "Dealer Four",
    phone: "+1 415 555-0123",
    email: "dealer4@example.com",
    address: "456 Market Road, New Delhi",
    detailsUrl: "/dealer-detail",
    mapUrl: "https://maps.google.com/?q=New+Delhi",
  },
];

// location data

export const showrooms: Showroom[] = [
  {
    id: 1,
    name: "ABC Motors",
    phone: "+911234567890",
    email: "abc@gmail.com",
    address: "Connaught Place, New Delhi",
    mapUrl: "https://www.google.com/maps?q=28.6315,77.2167",
  },
];
