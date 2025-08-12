import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Book } from '@/types';

interface BookCardProps {
  book: Book;
  onAddToCart?: (book: Book) => void;
  onPreview?: (book: Book) => void;
}

export function BookCard({ book, onAddToCart, onPreview }: BookCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="aspect-[3/4] relative mb-4 overflow-hidden rounded-lg">
          <img
            src={book.cover_image_url}
            alt={book.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="text-xs">
              {book.format.join(', ')}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <Link 
            to={`/books/${book.id}`}
            className="block"
          >
            <h3 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
              {book.title}
            </h3>
          </Link>

          <p className="text-muted-foreground text-sm">
            by {book.author}
          </p>

          <div className="flex items-center space-x-1">
            {book.average_rating ? (
              <>
                <div className="flex items-center">
                  {renderStars(book.average_rating)}
                </div>
                <span className="text-sm text-muted-foreground ml-2">
                  ({book.review_count || 0})
                </span>
              </>
            ) : (
              <span className="text-sm text-muted-foreground">No reviews yet</span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">
              {formatPrice(book.price)}
            </span>
            {book.category && (
              <Badge variant="outline" className="text-xs">
                {book.category.name}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 space-y-2">
        <div className="flex space-x-2 w-full">
          {onPreview && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPreview(book)}
              className="flex-1"
            >
              <Eye className="h-4 w-4 mr-1" />
              Preview
            </Button>
          )}
          <Button
            onClick={() => onAddToCart?.(book)}
            size="sm"
            className="flex-1"
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add to Cart
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}