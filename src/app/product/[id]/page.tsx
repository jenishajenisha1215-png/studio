"use client";

import { useState } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, ShoppingCart, Sparkles } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useWishlist } from '@/hooks/use-wishlist';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/types';
import { answerProductQuestion } from '@/ai/flows/answer-product-question';

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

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


export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id) as Product;
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { toast } = useToast();

  if (!product) {
    notFound();
  }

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

      <ProductQuestionAI product={product} />

    </div>
  );
}
