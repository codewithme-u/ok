import type { Property, Review } from '@/lib/types';
import { Wifi, Car, UtensilsCrossed, Tv, Wind, Refrigerator, Dumbbell, PawPrint } from 'lucide-react';

const users = {
  seller1: { id: 'seller1', name: 'Ramesh K.', avatar: 'https://picsum.photos/seed/seller1/100/100', role: 'SELLER' as const },
  seller2: { id: 'seller2', name: 'Sita P.', avatar: 'https://picsum.photos/seed/seller2/100/100', role: 'SELLER' as const },
  customer1: { id: 'customer1', name: 'Liam Johnson', avatar: 'https://picsum.photos/seed/user1/100/100', role: 'CUSTOMER' as const},
  customer2: { id: 'customer2', name: 'Olivia Smith', avatar: 'https://picsum.photos/seed/user2/100/100', role: 'CUSTOMER' as const},
};

const amenities = {
  wifi: { id: '1', name: 'Wi-Fi', icon: Wifi },
  parking: { id: '2', name: 'Parking', icon: Car },
  kitchen: { id: '3', name: 'Kitchen', icon: UtensilsCrossed },
  tv: { id: '4', name: 'TV', icon: Tv },
  ac: { id: '5', name: 'Air Conditioning', icon: Wind },
  fridge: { id: '6', name: 'Refrigerator', icon: Refrigerator },
  gym: { id: '7', name: 'Gym', icon: Dumbbell },
  pets: { id: '8', name: 'Pet Friendly', icon: PawPrint },
};

const reviews: { [key: string]: Review[] } = {
  '1': [
    {
      id: 'rev1',
      user: users.customer1,
      rating: 5,
      comment: 'Absolutely stunning apartment with modern amenities. The view from the balcony is breathtaking. The host was very responsive and helpful. Highly recommended!',
      date: '2023-10-15T10:00:00Z',
    },
    {
      id: 'rev2',
      user: users.customer2,
      rating: 4,
      comment: 'Great location and a very comfortable stay. The apartment was clean and well-maintained. Just a minor issue with the water pressure, but it was fixed promptly.',
      date: '2023-09-20T14:30:00Z',
    },
  ],
   '2': [
    {
      id: 'rev3',
      user: users.customer1,
      rating: 5,
      comment: 'Perfect house for a family. The garden is lovely and our kids enjoyed playing there. The neighborhood is very quiet and safe.',
      date: '2024-01-10T18:00:00Z',
    }
  ]
};


const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Apartment in Lazimpat',
    description: 'A beautiful and spacious modern apartment located in the heart of Lazimpat. Comes fully furnished with all modern amenities. Ideal for expats and families. Enjoy stunning city views from the balcony.',
    address: 'Lazimpat, Kathmandu',
    city: 'Kathmandu',
    district: 'Kathmandu',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1200,
    pricePerMonth: 80000,
    propertyType: 'Apartment',
    status: 'Available',
    owner: users.seller1,
    images: ['https://picsum.photos/seed/prop1-1/800/600', 'https://picsum.photos/seed/prop1-2/800/600', 'https://picsum.photos/seed/prop1-3/800/600'],
    amenities: [amenities.wifi, amenities.parking, amenities.kitchen, amenities.ac, amenities.tv],
    rating: 4.8,
    reviewsCount: 23,
    reviews: reviews['1'] || [],
  },
  {
    id: '2',
    title: 'Cozy Family House in Bhaisepati',
    description: 'A charming and cozy family house in a peaceful residential area of Bhaisepati. Features a beautiful garden and ample parking space. Perfect for those looking for a quiet and serene living environment.',
    address: 'Bhaisepati, Lalitpur',
    city: 'Lalitpur',
    district: 'Lalitpur',
    bedrooms: 4,
    bathrooms: 3,
    areaSqFt: 2500,
    pricePerMonth: 120000,
    propertyType: 'House',
    status: 'Available',
    owner: users.seller2,
    images: ['https://picsum.photos/seed/prop2-1/800/600', 'https://picsum.photos/seed/prop2-2/800/600', 'https://picsum.photos/seed/prop2-3/800/600'],
    amenities: [amenities.parking, amenities.kitchen, amenities.pets, amenities.wifi],
    rating: 4.5,
    reviewsCount: 15,
    reviews: reviews['2'] || [],
  },
  {
    id: '3',
    title: 'Sunny Flat with Terrace in Patan',
    description: 'Bright and sunny top-floor flat in historic Patan. Enjoy your mornings on the private terrace with a view of the heritage sites. Walking distance to Patan Durbar Square and many fine restaurants.',
    address: 'Patan Sundhara, Lalitpur',
    city: 'Lalitpur',
    district: 'Lalitpur',
    bedrooms: 1,
    bathrooms: 1,
    areaSqFt: 800,
    pricePerMonth: 55000,
    propertyType: 'Flat',
    status: 'Rented',
    owner: users.seller1,
    images: ['https://picsum.photos/seed/prop3-1/800/600', 'https://picsum.photos/seed/prop3-2/800/600'],
    amenities: [amenities.wifi, amenities.kitchen, amenities.fridge],
    rating: 4.9,
    reviewsCount: 31,
    reviews: [],
  },
  {
    id: '4',
    title: 'Luxury Apartment with Pool Access',
    description: 'Experience luxury living in this high-end apartment with access to a swimming pool and gym. Located in a secure and prestigious complex, this property offers comfort, style, and convenience.',
    address: 'Dhobighat, Lalitpur',
    city: 'Lalitpur',
    district: 'Lalitpur',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 1800,
    pricePerMonth: 150000,
    propertyType: 'Apartment',
    status: 'Available',
    owner: users.seller2,
    images: ['https://picsum.photos/seed/prop4-1/800/600', 'https://picsum.photos/seed/prop4-2/800/600', 'https://picsum.photos/seed/prop4-3/800/600', 'https://picsum.photos/seed/prop4-4/800/600'],
    amenities: [amenities.wifi, amenities.parking, amenities.ac, amenities.tv, amenities.gym],
    rating: 4.7,
    reviewsCount: 18,
    reviews: [],
  },
    {
    id: '5',
    title: 'Traditional Newari House for Rent',
    description: 'A beautifully restored traditional Newari house in the old town of Bhaktapur. Experience authentic Nepali living with intricately carved wooden windows and doors. A unique opportunity for cultural immersion.',
    address: 'Bhaktapur Durbar Square, Bhaktapur',
    city: 'Bhaktapur',
    district: 'Bhaktapur',
    bedrooms: 3,
    bathrooms: 2,
    areaSqFt: 1500,
    pricePerMonth: 70000,
    propertyType: 'House',
    status: 'Available',
    owner: users.seller1,
    images: ['https://picsum.photos/seed/prop5-1/800/600', 'https://picsum.photos/seed/prop5-2/800/600'],
    amenities: [amenities.wifi, amenities.kitchen],
    rating: 4.6,
    reviewsCount: 25,
    reviews: [],
  },
  {
    id: '6',
    title: 'Budget-Friendly Flat in Kirtipur',
    description: 'A clean and simple flat available at an affordable price in Kirtipur. Close to Tribhuvan University. Suitable for students or a small family. Good access to public transport.',
    address: 'Naya Bazar, Kirtipur',
    city: 'Kathmandu',
    district: 'Kathmandu',
    bedrooms: 2,
    bathrooms: 1,
    areaSqFt: 900,
    pricePerMonth: 25000,
    propertyType: 'Flat',
    status: 'Available',
    owner: users.seller2,
    images: ['https://picsum.photos/seed/prop6-1/800/600'],
    amenities: [amenities.parking, amenities.kitchen],
    rating: 4.2,
    reviewsCount: 9,
    reviews: [],
  }
];

export const getProperties = (): Property[] => {
  return properties;
};

export const getFeaturedProperties = (): Property[] => {
  return properties.filter(p => p.status === 'Available').slice(0, 3);
};

export const getPropertyById = (id: string): Property | undefined => {
  return properties.find(p => p.id === id);
};
