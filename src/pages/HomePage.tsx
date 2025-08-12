import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BookGrid } from '@/components/books/BookGrid';
import { Book } from '@/types';
import { mockDb } from '@/lib/mockData';
import { toast } from 'sonner';

export default function HomePage() {
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [newReleases, setNewReleases] = useState<Book[]>([]);
  const [bestsellers, setBestsellers] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const allBooks = await mockDb.getBooks();
        
        // Get featured books (highest rated)
        const featured = allBooks
          .sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0))
          .slice(0, 5);
        
        // Get new releases (most recent)
        const newBooks = allBooks
          .sort((a, b) => new Date(b.publication_date).getTime() - new Date(a.publication_date).getTime())
          .slice(0, 5);
        
        // Get bestsellers (most reviews)
        const popular = allBooks
          .sort((a, b) => (b.review_count || 0) - (a.review_count || 0))
          .slice(0, 5);

        setFeaturedBooks(featured);
        setNewReleases(newBooks);
        setBestsellers(popular);
      } catch (error) {
        console.error('Error fetching books:', error);
        toast.error('Failed to load books');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const handleAddToCart = (book: Book) => {
    toast.success(`${book.title} added to cart!`);
  };

  const handlePreview = (book: Book) => {
    toast.info(`Opening preview for ${book.title}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Discover Your Next
              <span className="text-primary block">Great Read</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Explore thousands of e-books from bestselling authors and discover new voices. 
              Read anywhere, anytime with our digital library.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/catalog">
                <Button size="lg" className="px-8">
                  Browse Books
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/auth/signup">
                <Button size="lg" variant="outline" className="px-8">
                  Sign Up Free
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
                <div className="text-muted-foreground">Books Available</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">50,000+</div>
                <div className="text-muted-foreground">Happy Readers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Authors</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Star className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Featured Books</h2>
            </div>
            <Link to="/catalog?featured=true">
              <Button variant="ghost">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <BookGrid
            books={featuredBooks}
            loading={loading}
            onAddToCart={handleAddToCart}
            onPreview={handlePreview}
          />
        </div>
      </section>

      {/* New Releases Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Clock className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">New Releases</h2>
            </div>
            <Link to="/catalog?sort=newest">
              <Button variant="ghost">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <BookGrid
            books={newReleases}
            loading={loading}
            onAddToCart={handleAddToCart}
            onPreview={handlePreview}
          />
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Bestsellers</h2>
            </div>
            <Link to="/catalog?sort=popular">
              <Button variant="ghost">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <BookGrid
            books={bestsellers}
            loading={loading}
            onAddToCart={handleAddToCart}
            onPreview={handlePreview}
          />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find books in your favorite genres and discover new interests
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Fiction', icon: '📚', count: '2,500+' },
              { name: 'Non-Fiction', icon: '📖', count: '1,800+' },
              { name: 'Science Fiction', icon: '🚀', count: '1,200+' },
              { name: 'Romance', icon: '💕', count: '1,500+' },
              { name: 'Mystery', icon: '🔍', count: '900+' },
              { name: 'Biography', icon: '👤', count: '600+' },
              { name: 'Business', icon: '💼', count: '800+' },
              { name: 'Self-Help', icon: '💪', count: '700+' },
            ].map((category) => (
              <Link
                key={category.name}
                to={`/catalog?category=${category.name.toLowerCase().replace(' ', '-')}`}
                className="bg-card p-6 rounded-lg border hover:shadow-lg transition-shadow text-center group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} books</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Reading?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of readers and build your digital library today
          </p>
          <Link to="/auth/signup">
            <Button size="lg" variant="secondary" className="px-8">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}