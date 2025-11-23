export interface Property {
  id: number;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  address: string;
  city: string;
  image: string;
  type: 'Buy' | 'Rent';
  isFeatured?: boolean;
  description?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: 'users' | 'search' | 'home';
}

export type FilterState = {
  location: string;
  propertyType: string;
  priceRange: string;
};