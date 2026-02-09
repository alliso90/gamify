export interface Game {
  id: string;
  title: string;
  description: string;
  price: number;
  discountedPrice?: number;
  releaseDate: string;
  developer: string;
  publisher: string;
  genres: string[];
  tags: string[];
  platforms: string[];
  rating: number;
  thumbnailUrl: string;
  bannerUrl: string;
  screenshots: string[];
  featured: boolean;
  trending: boolean;
}

export interface CartItem {
  gameId: string;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  wishlist: string[];
}

export type SortOption = 'price-asc' | 'price-desc' | 'rating' | 'release-date' | 'alphabetical';

export interface FilterOptions {
  genres?: string[];
  platforms?: string[];
  priceRange?: [number, number];
  rating?: number;
}