export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'women' | 'men' | 'accessories' | 'jewelry' | 'shoes';
  subcategory: string;
  image: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviews: number;
  badge?: 'new' | 'sale' | 'trending' | 'limited';
  description: string;
  inStock: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  size: string;
  color: { name: string; hex: string };
  quantity: number;
}
