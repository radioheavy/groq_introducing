export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  variants: ProductVariant[];
  inStock: boolean;
}

export interface ProductVariant {
  id: string;
  color: string;
  colorCode: string;
  sizes: SizeVariant[];
}

export interface SizeVariant {
  size: string;
  stock: number;
  available: boolean;
}

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  color: string;
  colorCode: string;
  size: string;
  price: number;
  quantity: number;
}

