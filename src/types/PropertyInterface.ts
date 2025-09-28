export interface IProperty {
  title: string;
  description: string;
  images: string[];
  location: string;
  address: string;
  type: "apartment" | "house" | "villa" | "hotel" | "room";
  price: number;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  amenities: string[];
  availableFrom: Date;
  availableTo: Date;
  createdAt: Date;
  updatedAt: Date;
}