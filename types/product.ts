export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  colors: string[];
  storage: string[];
  ram: string[];
  display: string;
  processor: string;
  rearCamera: string;
  frontCamera: string;
  battery: string;
  charging: string;
  operatingSystem: string;
  connectivity: string[];
  weight: string;
  releaseYear: number;
  shortSpec: string;
  description: string;
  featured: boolean;
  popular: boolean;
  deal: boolean;
}

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  color: string;
  storage: string;
  ram: string;
  quantity: number;
}

export type OrderStatus = "Pending" | "Processing" | "Completed" | "Cancelled";

export interface OrderItem {
  productId: number;
  slug: string;
  name: string;
  brand: string;
  image: string;
  color: string;
  storage: string;
  ram: string;
  unitPrice: number;
  quantity: number;
  itemTotal: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
}

export type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating";

export interface ProductFiltersState {
  brands: string[];
  priceRanges: string[];
  storage: string[];
  ram: string[];
}
