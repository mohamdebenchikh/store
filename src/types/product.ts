export interface ColorOption {
  name: string;
  nameAr: string;
  hex: string;
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  category: string;
  price: number;
  salePrice?: number;
  images: string[];
  sizes: string[];
  colors: ColorOption[];
  description: string;
  material: string;
  inStock: boolean;
  featured: boolean;
  badge?: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: ColorOption;
  quantity: number;
}
