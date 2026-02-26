import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-TZ", {
    style: "currency",
    currency: "TZS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatDateShort(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(d);
}

export function isOfferActive(offer?: { startDate: string; endDate: string }): boolean {
  if (!offer) return false;
  const now = new Date();
  const startDate = new Date(offer.startDate);
  const endDate = new Date(offer.endDate);
  return now >= startDate && now <= endDate;
}

// Get product image from Unsplash based on category
export function getProductImage(category: string, index: number = 0): string {
  const images: Record<string, string[]> = {
    'Groceries': [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574856344991-aaa31b6f4ce3?w=600&h=600&fit=crop',
    ],
    'Electronics': [
      'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop',
    ],
    'Clothing': [
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1598032895397-b9d16c8c9285?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop',
    ],
    'Baby Products': [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1596461200595-17782eddc1f2?w=600&h=600&fit=crop',
    ],
    'Laundry': [
      'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&h=600&fit=crop',
    ],
    'Personal Care': [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop',
    ],
    'Perfumes': [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=600&fit=crop',
    ],
    'Household': [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=600&fit=crop',
    ],
    'Accessories': [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=600&fit=crop',
    ],
    'Fruits': [
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=600&h=600&fit=crop',
    ],
    'Vegetables': [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1598170845059-87b5892c38e3?w=600&h=600&fit=crop',
    ],
  };
  
  const categoryImages = images[category] || images['Groceries'] || [];
  return categoryImages[index % categoryImages.length] || '/placeholder.svg';
}
