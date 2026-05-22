export interface ColorOption {
  name: string;
  hex: string;
}

export interface Shoe {
  id: string;
  name: string;
  gender: 'men' | 'women';
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  sizes: number[];
  colors: ColorOption[];
  description: string;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  inStock: boolean;
}

export interface CartItem {
  shoe: Shoe;
  selectedSize: number;
  selectedColor: ColorOption;
  quantity: number;
}

export type CategoryFilter = 'all' | 'sneakers' | 'boots' | 'classic' | 'sandals';
export type GenderFilter = 'all' | 'men' | 'women';
export type SortOption = 'rating' | 'price-asc' | 'price-desc' | 'popular';
