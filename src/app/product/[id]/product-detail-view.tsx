
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, ShoppingCart, Sparkles, Star } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useWishlist } from '@/hooks/use-wishlist';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { Product, Review } from '@/lib/types';
import { answerProductQuestion } from '@/ai/flows/answer-product-question';

function ProductQuestionAI({ product }: { product: Product }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAskQuestion = async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    setAnswer('');
    try {
      const result = await answerProductQuestion({ productId: product.id, question });
      setAnswer(result.answer);
    } catch (error) {
      console.error(error);
      setAnswer("Sorry, I couldn't get an answer for that. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="mt-8 lg:mt-12 bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Sparkles className="h-5 w-5 text-accent" />
          Ask a question
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input 
            placeholder={`e.g., "Is this guitar good for beginners?"`}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
            disabled={isLoading}
          />
          <Button onClick={handleAskQuestion} disabled={isLoading}>
            {isLoading ? 'Thinking...' : 'Ask'}
          </Button>
        </div>
        {(isLoading || answer) && (
          <div className="mt-4 p-4 border rounded-md bg-muted/50">
            {isLoading && <p className="text-muted-foreground animate-pulse">Finding an answer...</p>}
            {answer && <p className="text-card-foreground leading-relaxed">{answer}</p>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-5 w-5',
            i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          )}
        />
      ))}
    </div>
  );
}

function ProductReviews({ product }: { product: Product }) {
  const { reviews } = product;
  const averageRating = reviews.length > 0 ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length : 0;

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold tracking-tight mb-4">Customer Reviews</h2>
      
      {reviews.length > 0 ? (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <p className="text-2xl font-bold">{averageRating.toFixed(1)}</p>
                <StarRating rating={Math.round(averageRating)} />
              </div>
              <p className="text-muted-foreground">Based on {reviews.length} review{reviews.length > 1 ? 's' : ''}</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Separator />
            {reviews.map((review) => (
              <div key={review.id} className="flex gap-4">
                <Avatar>
                  <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{review.author}</p>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{new Date(review.date).toLocaleDateString()}</p>
                  <p className="text-card-foreground leading-relaxed">{review.text}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : (
        <div className="text-center text-muted-foreground py-8">
          <p>No reviews yet. Be the first to share your thoughts!</p>
        </div>
      )}
    </div>
  );
}

export function ProductDetailView({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { toast } = useToast();

  const isProductInWishlist = isInWishlist(product.id);

  const handleWishlistToggle = () => {
    if (isProductInWishlist) {
      removeFromWishlist(product.id);
      toast({ title: 'Removed from wishlist' });
    } else {
      addToWishlist(product);
      toast({ title: 'Added to wishlist' });
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
    toast({ title: 'Added to cart!', description: `${product.name} is now in your cart.` });
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg border">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            data-ai-hint={product.imageHint}
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-muted-foreground">{product.category}</p>
          <h1 className="text-3xl lg:text-4xl font-bold mt-2 tracking-tight">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mt-4">${product.price.toFixed(2)}</p>
          <p className="text-muted-foreground mt-6 text-base md:text-lg leading-relaxed">{product.description}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="flex-1" onClick={handleWishlistToggle}>
              <Heart className={cn("mr-2 h-5 w-5", isProductInWishlist && 'fill-destructive text-destructive')} />
              {isProductInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
            </Button>
          </div>
        </div>
      </div>

      <ProductReviews product={product} />
      <ProductQuestionAI product={product} />

    </div>
  );
}
