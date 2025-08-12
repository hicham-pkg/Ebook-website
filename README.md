# EBookHub - Digital Bookstore Platform

A modern, responsive e-book store built with React, TypeScript, Tailwind CSS, and Supabase. Features a complete e-commerce solution with user authentication, shopping cart, secure payments, and admin management.

## 🚀 Features

### Customer Features
- **Browse & Search**: Comprehensive catalog with advanced filtering and search
- **Book Details**: Detailed book pages with reviews and ratings
- **Shopping Cart**: Add books to cart with quantity management
- **User Authentication**: Secure login/register with email verification
- **Secure Checkout**: Stripe/PayPal integration for payments
- **Order Management**: Order history and download access
- **Sample Preview**: Preview chapters before purchase
- **Reviews & Ratings**: User-generated content with moderation
- **Responsive Design**: Optimized for desktop, tablet, and mobile

### Admin Features
- **Book Management**: Add, edit, and manage e-book catalog
- **Order Processing**: View and manage customer orders
- **User Management**: Manage user accounts and permissions
- **Review Moderation**: Approve, edit, or reject user reviews
- **Analytics Dashboard**: Sales and user engagement metrics
- **Content Management**: Upload book files and cover images

### Technical Features
- **Modern Stack**: React 18, TypeScript, Tailwind CSS
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Authentication**: Supabase Auth with role-based access
- **File Storage**: Secure file upload and delivery via Supabase Storage
- **Payment Processing**: Stripe integration with webhooks
- **Email Service**: Transactional emails for orders and notifications
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Security**: Input validation, CSRF protection, secure sessions

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Shadcn/ui Components
- **Backend**: Supabase (Database, Auth, Storage, Edge Functions)
- **Payments**: Stripe API
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router v6

## 📋 Prerequisites

- Node.js 18+ and pnpm
- Supabase account and project
- Stripe account (for payments)
- Basic understanding of React and TypeScript

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd ebook-store
pnpm install
```

### 2. Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```bash
# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Stripe
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
```

### 3. Database Setup

1. Create a new Supabase project
2. Run the SQL schema from `src/lib/database-setup.sql` in the Supabase SQL editor
3. Enable Row Level Security (RLS) on your tables
4. Configure authentication providers in Supabase Dashboard

### 4. Storage Setup

1. In Supabase Dashboard, go to Storage
2. Create buckets:
   - `book-covers` (public)
   - `book-files` (private)
   - `user-avatars` (public)

### 5. Run Development Server

```bash
pnpm run dev
```

Visit `http://localhost:5173` to see your application.

## 📚 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── books/          # Book-related components
│   ├── layout/         # Layout components (Header, Footer)
│   └── ui/             # Shadcn/ui components
├── contexts/           # React contexts (Auth, Cart)
├── lib/               # Utilities and configurations
│   ├── auth.ts        # Authentication helpers
│   ├── supabase.ts    # Supabase client and helpers
│   ├── payment.ts     # Payment processing
│   └── mockData.ts    # Development mock data
├── pages/             # Page components
│   ├── auth/          # Authentication pages
│   └── ...            # Other pages
├── types/             # TypeScript type definitions
└── App.tsx           # Main application component
```

## 🔧 Configuration

### Supabase Setup

1. **Authentication**:
   - Enable email authentication
   - Configure email templates
   - Set up OAuth providers (optional)

2. **Database**:
   - Run the provided SQL schema
   - Configure RLS policies
   - Set up triggers and functions

3. **Storage**:
   - Create storage buckets
   - Configure access policies
   - Set up CDN (optional)

### Stripe Setup

1. Create Stripe account
2. Get API keys from Stripe Dashboard
3. Configure webhooks for payment processing
4. Set up products and pricing (optional)

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

```bash
pnpm run build
```

Deploy the `dist` folder to your preferred hosting platform.

### Environment Variables

Set the following environment variables in your deployment platform:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_STRIPE_PUBLISHABLE_KEY`

### Backend Setup

1. **Supabase Edge Functions** (Optional):
   - Deploy payment processing functions
   - Set up webhook handlers
   - Configure CORS policies

2. **Database Migration**:
   - Run production schema
   - Set up backup policies
   - Configure monitoring

## 🔒 Security Considerations

- **Row Level Security**: All sensitive data protected with RLS
- **Input Validation**: All forms validated with Zod schemas
- **File Upload**: Secure file handling with type validation
- **Payment Security**: PCI-compliant payment processing
- **HTTPS**: Always use HTTPS in production
- **Environment Variables**: Never commit sensitive keys

## 📊 Performance Optimization

- **Responsive Images**: Optimized book covers and assets
- **Code Splitting**: Lazy-loaded routes and components
- **Caching**: Proper cache headers for static assets
- **Database Indexes**: Optimized queries with proper indexing
- **CDN**: Use Supabase CDN for file delivery

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 API Documentation

### Authentication Endpoints
- `POST /auth/signin` - User login
- `POST /auth/signup` - User registration
- `POST /auth/signout` - User logout
- `POST /auth/reset` - Password reset

### Book Endpoints
- `GET /books` - List books with filters
- `GET /books/:id` - Get book details
- `POST /books` - Create book (admin)
- `PUT /books/:id` - Update book (admin)

### Order Endpoints
- `POST /orders` - Create order
- `GET /orders` - List user orders
- `GET /orders/:id` - Get order details

## 🐛 Troubleshooting

### Common Issues

1. **Supabase Connection Issues**:
   - Check environment variables
   - Verify Supabase project URL
   - Ensure RLS policies are correct

2. **Payment Processing Issues**:
   - Verify Stripe keys
   - Check webhook configuration
   - Test with Stripe test cards

3. **File Upload Issues**:
   - Check storage bucket permissions
   - Verify file size limits
   - Ensure proper CORS configuration

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For support, please open an issue in the repository or contact the development team.

---

**EBookHub** - Building the future of digital reading 📚✨