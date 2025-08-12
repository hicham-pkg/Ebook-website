import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { CartItem } from '@/types';
import { toast } from 'sonner';

export default function CartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock cart data
  useEffect(() => {
    // Simulate loading cart items
    const mockCartItems: CartItem[] = [
      {
        id: '1',
        book_id: '1',
        quantity: 1,
        added_at: '2024-01-01T00:00:00Z',
        book: {
          id: '1',
          title: 'The Digital Revolution',
          author: 'Sarah Johnson',
          publisher: 'Tech Publications',
          description: 'A comprehensive guide to understanding the digital transformation.',
          price: 12.99,
          cover_image_url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
          file_url: '/books/digital-revolution.pdf',
          file_size: 5242880,
          format: ['PDF', 'EPUB'],
          language: 'English',
          publication_date: '2024-01-15',
          category_id: '2',
          status: 'PUBLISHED',
          created_at: '2024-01-01T00:00:00Z',
          updated_at: '2024-01-15T00:00:00Z'
        }
      },
      {
        id: '2',
        book_id: '3',
        quantity: 1,
        added_at: '2024-01-02T00:00:00Z',
        book: {
          id: '3',
          title: 'Love in Paris',
          author: 'Emma Williams',
          publisher: 'Romance Books Inc',
          description: 'A heartwarming romance set in beautiful Paris.',
          price: 7.99,
          cover_image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
          file_url: '/books/love-in-paris.pdf',
          file_size: 2097152,
          format: ['PDF', 'EPUB'],
          language: 'English',
          publication_date: '2024-03-01',
          category_id: '4',
          status: 'PUBLISHED',
          created_at: '2024-02-15T00:00:00Z',
          updated_at: '2024-03-01T00:00:00Z'
        }
      }
    ];
    setCartItems(mockCartItems);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.book.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setCartItems(prev => 
      prev.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
    toast.success('Quantity updated');
  };

  const handleRemoveItem = (itemId: string) => {
    const item = cartItems.find(item => item.id === itemId);
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    toast.success(`${item?.book.title} removed from cart`);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    navigate('/catalog');
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">
            Looks like you haven't added any books to your cart yet. 
            Discover amazing books and start building your digital library!
          </p>
          <div className="space-y-4">
            <Button onClick={handleContinueShopping} size="lg">
              Browse Books
            </Button>
            <div>
              <Link to="/" className="text-primary hover:underline">
                Return to Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link 
          to="/catalog" 
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Continue Shopping
        </Link>
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
        <p className="text-muted-foreground">
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Book Cover */}
                  <div className="w-full sm:w-32 flex-shrink-0">
                    <img
                      src={item.book.cover_image_url}
                      alt={item.book.title}
                      className="w-full aspect-[3/4] object-cover rounded-lg"
                    />
                  </div>

                  {/* Book Details */}
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link 
                          to={`/books/${item.book.id}`}
                          className="text-lg font-semibold hover:text-primary transition-colors"
                        >
                          {item.book.title}
                        </Link>
                        <p className="text-muted-foreground">by {item.book.author}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {item.book.format.map(format => (
                            <Badge key={format} variant="outline" className="text-xs">
                              {format}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold">
                          {formatPrice(item.book.price * item.quantity)}
                        </div>
                        {item.quantity > 1 && (
                          <div className="text-sm text-muted-foreground">
                            {formatPrice(item.book.price)} each
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <Button 
                onClick={handleCheckout} 
                size="lg" 
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Proceed to Checkout'}
              </Button>

              <Button 
                variant="outline" 
                onClick={handleContinueShopping}
                className="w-full"
              >
                Continue Shopping
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                <p>Free delivery on all digital downloads</p>
                <p>Secure checkout with SSL encryption</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}