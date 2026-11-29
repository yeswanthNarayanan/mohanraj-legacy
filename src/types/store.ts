export interface Product {
  id: string;
  title: string;
  category: 'fashion' | 'decor' | 'furniture' | 'gifts' | 'toys' | 'chairs' | 'shoes' | 'lifestyle' | string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  tag?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  colors?: { name: string; hex: string }[];
  description?: string;
  features?: string[];
  inStock?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  avatarColor: string;
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  count?: string;
}
