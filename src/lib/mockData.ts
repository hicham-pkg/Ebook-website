import { Book, Category, Review, User } from '../types';

// Mock categories
export const mockCategories: Category[] = [
  { id: '1', name: 'Fiction', slug: 'fiction', description: 'Fictional stories and novels', sort_order: 1 },
  { id: '2', name: 'Non-Fiction', slug: 'non-fiction', description: 'Educational and factual books', sort_order: 2 },
  { id: '3', name: 'Science Fiction', slug: 'sci-fi', description: 'Science fiction and fantasy', sort_order: 3 },
  { id: '4', name: 'Romance', slug: 'romance', description: 'Romance novels', sort_order: 4 },
  { id: '5', name: 'Mystery', slug: 'mystery', description: 'Mystery and thriller books', sort_order: 5 },
  { id: '6', name: 'Biography', slug: 'biography', description: 'Biographies and memoirs', sort_order: 6 },
  { id: '7', name: 'Business', slug: 'business', description: 'Business and entrepreneurship', sort_order: 7 },
  { id: '8', name: 'Self-Help', slug: 'self-help', description: 'Self-improvement and motivation', sort_order: 8 },
];

// Mock books
export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Digital Revolution',
    author: 'Sarah Johnson',
    publisher: 'Tech Publications',
    isbn: '978-1234567890',
    description: 'A comprehensive guide to understanding the digital transformation of our world. This book explores how technology has changed the way we live, work, and interact with each other.',
    price: 12.99,
    cover_image_url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
    file_url: '/books/digital-revolution.pdf',
    file_size: 5242880,
    format: ['PDF', 'EPUB'],
    language: 'English',
    publication_date: '2024-01-15',
    category_id: '2',
    status: 'PUBLISHED',
    average_rating: 4.5,
    review_count: 127,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T00:00:00Z',
    category: mockCategories[1]
  },
  {
    id: '2',
    title: 'Quantum Dreams',
    author: 'Dr. Michael Chen',
    publisher: 'Science Press',
    isbn: '978-2345678901',
    description: 'An exciting science fiction novel that explores the possibilities of quantum physics and parallel universes. A thrilling adventure through space and time.',
    price: 9.99,
    cover_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    file_url: '/books/quantum-dreams.epub',
    file_size: 3145728,
    format: ['EPUB', 'MOBI'],
    language: 'English',
    publication_date: '2024-02-01',
    category_id: '3',
    status: 'PUBLISHED',
    average_rating: 4.2,
    review_count: 89,
    created_at: '2024-01-15T00:00:00Z',
    updated_at: '2024-02-01T00:00:00Z',
    category: mockCategories[2]
  },
  {
    id: '3',
    title: 'Love in Paris',
    author: 'Emma Williams',
    publisher: 'Romance Books Inc',
    isbn: '978-3456789012',
    description: 'A heartwarming romance set in the beautiful city of Paris. Follow the journey of two souls finding love against all odds.',
    price: 7.99,
    cover_image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    file_url: '/books/love-in-paris.pdf',
    file_size: 2097152,
    format: ['PDF', 'EPUB'],
    language: 'English',
    publication_date: '2024-03-01',
    category_id: '4',
    status: 'PUBLISHED',
    average_rating: 4.7,
    review_count: 234,
    created_at: '2024-02-15T00:00:00Z',
    updated_at: '2024-03-01T00:00:00Z',
    category: mockCategories[3]
  },
  {
    id: '4',
    title: 'The Entrepreneur\'s Journey',
    author: 'Robert Martinez',
    publisher: 'Business World',
    isbn: '978-4567890123',
    description: 'Learn from successful entrepreneurs and discover the secrets to building a thriving business. Practical advice and real-world examples.',
    price: 15.99,
    cover_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    file_url: '/books/entrepreneur-journey.pdf',
    file_size: 6291456,
    format: ['PDF', 'EPUB', 'MOBI'],
    language: 'English',
    publication_date: '2024-02-15',
    category_id: '7',
    status: 'PUBLISHED',
    average_rating: 4.3,
    review_count: 156,
    created_at: '2024-02-01T00:00:00Z',
    updated_at: '2024-02-15T00:00:00Z',
    category: mockCategories[6]
  },
  {
    id: '5',
    title: 'Mystery of the Old Library',
    author: 'Detective Anne Brown',
    publisher: 'Mystery House',
    isbn: '978-5678901234',
    description: 'A gripping mystery that will keep you on the edge of your seat. When books start disappearing from an old library, detective Anne Brown must solve the case.',
    price: 11.99,
    cover_image_url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
    file_url: '/books/mystery-library.epub',
    file_size: 4194304,
    format: ['EPUB', 'PDF'],
    language: 'English',
    publication_date: '2024-01-30',
    category_id: '5',
    status: 'PUBLISHED',
    average_rating: 4.1,
    review_count: 78,
    created_at: '2024-01-20T00:00:00Z',
    updated_at: '2024-01-30T00:00:00Z',
    category: mockCategories[4]
  },
  {
    id: '6',
    title: 'Mindful Living',
    author: 'Dr. Lisa Thompson',
    publisher: 'Wellness Press',
    isbn: '978-6789012345',
    description: 'Discover the art of mindful living and transform your daily life. Practical techniques for reducing stress and finding inner peace.',
    price: 13.99,
    cover_image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    file_url: '/books/mindful-living.pdf',
    file_size: 3670016,
    format: ['PDF', 'EPUB'],
    language: 'English',
    publication_date: '2024-03-10',
    category_id: '8',
    status: 'PUBLISHED',
    average_rating: 4.6,
    review_count: 192,
    created_at: '2024-03-01T00:00:00Z',
    updated_at: '2024-03-10T00:00:00Z',
    category: mockCategories[7]
  }
];

// Mock users for reviews
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    first_name: 'John',
    last_name: 'Doe',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    email_verified: true,
    role: 'USER',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    first_name: 'Jane',
    last_name: 'Smith',
    avatar_url: 'https://images.unsplash.com/photo-1494790108755-2616b612b647?w=100&h=100&fit=crop&crop=face',
    email_verified: true,
    role: 'USER',
    created_at: '2024-01-02T00:00:00Z',
    updated_at: '2024-01-02T00:00:00Z'
  }
];

// Mock reviews
export const mockReviews: Review[] = [
  {
    id: '1',
    book_id: '1',
    user_id: '1',
    rating: 5,
    title: 'Excellent read!',
    content: 'This book provides great insights into the digital world. Highly recommended for anyone interested in technology.',
    status: 'APPROVED',
    helpful_votes: 12,
    created_at: '2024-01-20T00:00:00Z',
    updated_at: '2024-01-20T00:00:00Z',
    user: mockUsers[0]
  },
  {
    id: '2',
    book_id: '1',
    user_id: '2',
    rating: 4,
    title: 'Very informative',
    content: 'Great content, though some parts could be more detailed. Overall a good read.',
    status: 'APPROVED',
    helpful_votes: 8,
    created_at: '2024-01-25T00:00:00Z',
    updated_at: '2024-01-25T00:00:00Z',
    user: mockUsers[1]
  },
  {
    id: '3',
    book_id: '3',
    user_id: '1',
    rating: 5,
    title: 'Beautiful love story',
    content: 'Emma Williams has created a masterpiece. The descriptions of Paris are vivid and the romance is heartwarming.',
    status: 'APPROVED',
    helpful_votes: 23,
    created_at: '2024-03-05T00:00:00Z',
    updated_at: '2024-03-05T00:00:00Z',
    user: mockUsers[0]
  }
];

// Mock database functions for development
export const mockDb = {
  async getBooks(filters?: Record<string, string | number | undefined>) {
    let books = [...mockBooks];
    
    if (filters?.query) {
      const query = filters.query.toLowerCase();
      books = books.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query)
      );
    }
    
    if (filters?.category_id) {
      books = books.filter(book => book.category_id === filters.category_id);
    }
    
    if (filters?.min_price) {
      books = books.filter(book => book.price >= filters.min_price);
    }
    
    if (filters?.max_price) {
      books = books.filter(book => book.price <= filters.max_price);
    }
    
    return books;
  },

  async getBookById(id: string) {
    return mockBooks.find(book => book.id === id) || null;
  },

  async getCategories() {
    return mockCategories;
  },

  async getBookReviews(bookId: string) {
    return mockReviews.filter(review => review.book_id === bookId);
  }
};