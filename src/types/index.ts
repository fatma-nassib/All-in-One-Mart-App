export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  category: string;
  subCategory?: string; // e.g., "Baby Food", "Baby Care", "Laundry Detergent"
  supermarketId: string;
  inStock: boolean;
  discount?: number;
  offer?: {
    discount: number;
    startDate: string; // ISO date string
    endDate: string; // ISO date string
    label?: string; // e.g., "Sale", "New Arrival"
  };
  brand?: string;
  unit?: string; // e.g., "500g", "1L", "Pack of 6"
  rating?: number; // Product rating (0-5)
  stock?: number; // Stock quantity
  trending?: boolean; // Trending product badge
  featured?: boolean; // Featured product badge
  originalPrice?: number; // Original price for sale items
}

export interface Branch {
  name: string;
  address: string;
  phone: string;
  email?: string;
  openingHours?: string;
}

export interface Supermarket {
  id: string;
  name: string;
  logo: string;
  description: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  categories: string[];
  storeType: 'supermarket' | 'clothing' | 'shoes' | 'mixed';
  location?: string;
  address?: string;
  phone?: string;
  email?: string;
  openingHours?: string;
  branches?: Branch[];
  website?: string;
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  paymentMethods?: string[];
  returnPolicy?: string;
  shippingPolicy?: string;
}

export interface BasketItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  address?: string;
  phone?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: BasketItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';
  createdAt: Date;
  deliveryAddress: string;
}
