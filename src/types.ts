export interface Product {
  id: string;
  name: string;
  nameEn?: string;
  price: number;
  originalPrice?: number;
  category: string;
  mainImage: string;
  images: string[];
  description: string;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  isNew?: boolean;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  count?: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  productPrice: number;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  quantity: number;
  notes: string;
  totalPrice: number;
  date: string;
  status: 'pending' | 'completed' | 'canceled';
}

export interface StoreSettings {
  storeName: string;
  storeNameAr: string;
  logoText: string;
  primaryColor: string;
  secondaryBg: string;
  mainBg: string;
  whatsappColor: string;
  textColor: string;
  whatsappNumber: string;
  showCountdown: boolean;
  countdownTarget: string;
  countdownTitle: string;
  announcementText: string;
  orderButtonText: string;
  footerDescription: string;
  orderSuccessMessage: string;
  contactPrompt: string;
  themeId?: string;
  fontFamily?: string;
  buttonShape?: 'rounded' | 'rounded-lg' | 'rounded-full' | 'rounded-xl' | 'rounded-none';
}

