export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory: string;
  image: string;
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  rating: number;
  reviews: number;
  badge?: 'new' | 'sale' | 'trending' | 'limited';
  description: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}
