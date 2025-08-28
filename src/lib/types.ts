import type { LucideIcon } from 'lucide-react';

export type Role = 'CUSTOMER' | 'SELLER' | 'ADMIN';

export type User = {
  id: string;
  name: string;
  email: string;
  password: string; // This will be the hashed password
  avatar: string;
  role: Role;
};

export type Amenity = {
  id: string;
  name: string;
  icon: LucideIcon;
};

export type Property = {
  id: string;
  title: string;
  description: string;
  address: string;
  city: string;
  district: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  pricePerMonth: number;
  propertyType: 'House' | 'Flat' | 'Apartment';
  status: 'Available' | 'Rented';
  owner: User;
  images: string[];
  amenities: Amenity[];
  rating: number;
  reviews: number;
};
