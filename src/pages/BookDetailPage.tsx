import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Eye, Download, Share2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Book, Review } from '@/types';
import { mockDb } from '@/lib/mockData';
import { toast } from 'sonner';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    content: ''
  });

  useEffect(() => {
    const fetchBookData = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const [bookData, reviewsData] = await Promise.all([
          mockDb.getBookById(id),
          mockDb.getBookReviews(id)
        ]);

        setBook(bookData);
        setReviews(reviewsData);
      } catch (error) {
        console.error('Error fetching book data:', error);
        toast.error('Failed to load book details');
      } finally {
        setLoading(false);
      }
    };

    fetchBookData();
  }, [id]);

  const handleAddToCart = () => {
    if (book) {
      toast.success(`${book.title} added to cart!`);
    }
  };

  const handleBuyNow = () => {
    if (book) {
      toast.info(`Redirecting to checkout for ${book.title}`);
    }
  };

  const handlePreview = () => {
    if (book) {
      toast.info(`Opening preview for ${book.title}`);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!book) return;

    setReviewLoading(true);
    try {
      // Mock review submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Review submitted successfully!');
      setShowReviewForm(false);
      setNewReview({ rating: 5, title: '', content: '' });
    } catch (error) {
      toast.error('Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const stars = [];
    const sizeClass = size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-6 w-6' : 'h-4 w-4';
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`${sizeClass} ${
            i <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
          }`}
        />
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/3">
              <div className="aspect-[3/4] bg-muted rounded-lg"></div>
            </div>
            <div className="lg:w-2/3 space-y-4">
              <div className="h-8 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-4 bg-muted rounded w-1/4"></div>
              <div className="h-20 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Book Not Found</h1>
        <p className="text-muted-foreground mb-8">The book you're looking for doesn't exist.</p>
        <Link to="/catalog">
          <Button>Browse Catalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link to="/catalog" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Book Cover */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <img
              src={book.cover_image_url}
              alt={book.title}
              className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg"
            />
            
            {/* Action Buttons */}
            <div className="space-y-3 mt-6">
              <Button onClick={handleBuyNow} size="lg" className="w-full">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Buy Now - {formatPrice(book.price)}
              </Button>
              
              <Button onClick={handleAddToCart} variant="outline" size="lg" className="w-full">
                Add to Cart
              </Button>
              
              <div className="flex gap-2">
                <Button onClick={handlePreview} variant="outline" className="flex-1">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button onClick={handleShare} variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Book Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Basic Info */}
          <div>
            <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
            <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>
            
            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center">
                {renderStars(book.average_rating || 0, 'lg')}
              </div>
              <span className="text-lg font-semibold">
                {book.average_rating?.toFixed(1) || 'No rating'}
              </span>
              <span className="text-muted-foreground">
                ({book.review_count || 0} reviews)
              </span>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {book.category && (
                <Badge variant="secondary">{book.category.name}</Badge>
              )}
              {book.format.map(format => (
                <Badge key={format} variant="outline">{format}</Badge>
              ))}
              <Badge variant="outline">{book.language}</Badge>
            </div>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {book.description}
              </p>
            </CardContent>
          </Card>

          {/* Book Details */}
          <Card>
            <CardHeader>
              <CardTitle>Book Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="font-medium">Publisher:</span>
                  <span className="text-muted-foreground ml-2">{book.publisher}</span>
                </div>
                <div>
                  <span className="font-medium">Publication Date:</span>
                  <span className="text-muted-foreground ml-2">
                    {new Date(book.publication_date).toLocaleDateString()}
                  </span>
                </div>
                {book.isbn && (
                  <div>
                    <span className="font-medium">ISBN:</span>
                    <span className="text-muted-foreground ml-2">{book.isbn}</span>
                  </div>
                )}
                <div>
                  <span className="font-medium">File Size:</span>
                  <span className="text-muted-foreground ml-2">{formatFileSize(book.file_size)}</span>
                </div>
                <div>
                  <span className="font-medium">Language:</span>
                  <span className="text-muted-foreground ml-2">{book.language}</span>
                </div>
                <div>
                  <span className="font-medium">Formats:</span>
                  <span className="text-muted-foreground ml-2">{book.format.join(', ')}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Reviews ({reviews.length})
                <Button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  variant="outline"
                  size="sm"
                >
                  Write Review
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Review Form */}
              {showReviewForm && (
                <form onSubmit={handleSubmitReview} className="space-y-4 mb-8 p-4 border rounded-lg bg-muted/50">
                  <div>
                    <label className="block text-sm font-medium mb-2">Rating</label>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                          className="p-1"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= newReview.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Review Title</label>
                    <Input
                      value={newReview.title}
                      onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Summarize your review"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Review</label>
                    <Textarea
                      value={newReview.content}
                      onChange={(e) => setNewReview(prev => ({ ...prev, content: e.target.value }))}
                      placeholder="Write your detailed review..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button type="submit" disabled={reviewLoading}>
                      {reviewLoading ? 'Submitting...' : 'Submit Review'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowReviewForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-6">
                {reviews.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No reviews yet. Be the first to review this book!
                  </p>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                            {review.user.first_name[0]}{review.user.last_name[0]}
                          </div>
                          <div>
                            <div className="font-medium">
                              {review.user.first_name} {review.user.last_name}
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center">
                                {renderStars(review.rating, 'sm')}
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {new Date(review.created_at).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <h4 className="font-semibold mb-2">{review.title}</h4>
                      <p className="text-muted-foreground">{review.content}</p>
                      
                      {review.helpful_votes > 0 && (
                        <div className="mt-3 text-sm text-muted-foreground">
                          {review.helpful_votes} people found this helpful
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}