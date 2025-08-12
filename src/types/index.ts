export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  avatar_url?: string;
  email_verified: boolean;
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN';
  created_at: string;
  updated_at: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  isbn?: string;
  description: string;
  price: number;
  cover_image_url: string;
  file_url: string;
  file_size: number;
  format: FileFormat[];
  language: string;
  publication_date: string;
  category_id: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  average_rating?: number;
  review_count?: number;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  parent_id?: string;
  sort_order: number;
}

export interface CartItem {
  id: string;
  book_id: string;
  quantity: number;
  book: Book;
  added_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED';
  payment_intent_id?: string;
  billing_address: Address;
  created_at: string;
  updated_at: string;
  order_items: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  book_id: string;
  price: number;
  download_count: number;
  download_expires_at: string;
  book: Book;
}

export interface Review {
  id: string;
  book_id: string;
  user_id: string;
  rating: number;
  title: string;
  content: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  helpful_votes: number;
  created_at: string;
  updated_at: string;
  user: User;
}

export interface Address {
  first_name: string;
  last_name: string;
  email: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface SearchFilters {
  query?: string;
  category_id?: string;
  min_price?: number;
  max_price?: number;
  language?: string;
  rating?: number;
  sort_by?: 'title' | 'author' | 'price' | 'publication_date' | 'rating';
  sort_order?: 'asc' | 'desc';
}

export interface Newsletter {
  id: string;
  email: string;
  subscribed: boolean;
  subscribed_at: string;
}

export type FileFormat = 'PDF' | 'EPUB' | 'MOBI' | 'TXT';

export interface PaymentIntent {
  id: string;
  client_secret: string;
  amount: number;
  currency: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface CartState {
  items: CartItem[];
  total: number;
  loading: boolean;
  error: string | null;
}