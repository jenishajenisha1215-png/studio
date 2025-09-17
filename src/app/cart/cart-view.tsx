"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, ShoppingCart } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import type { CartItem } from '@/hooks/use-cart';

export function CartView() {
  const { cartItems, clearCart, cartTotal, cartCount } = useCart();
  const { toast } = useToast();

  const handleCheckout = () => {
    toast({
      title: "Checkout Initiated",
      description: "This is a mock checkout process for demonstration.",
    });
    // In a real application, you would redirect to a payment gateway.
  }

  if (cartCount === 0) {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[400px]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <ShoppingCart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="mt-6 text-xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-center text-sm text-muted-foreground">
                Add some products to your cart to see them here.
            </p>
            <Button asChild className="mt-6">
                <Link href="/">Continue Shopping</Link>
            </Button>
        </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
      <div className="lg:col-span-2">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Your Items ({cartCount})</CardTitle>
                <Button variant="outline" size="sm" onClick={() => {
                    clearCart();
                    toast({title: "Cart Cleared"});
                }}>
                    Clear Cart
                </Button>
            </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {cartItems.map(item => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Taxes</span>
              <span>Calculated at checkout</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="lg" className="w-full" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

function CartItemRow({ item }: { item: CartItem }) {
    const { removeFromCart, updateQuantity } = useCart();
    
    return (
        <div className="flex items-center gap-4 p-4 sm:p-6">
            <div className="relative h-24 w-24 flex-shrink-0 rounded-md overflow-hidden border">
                <Image
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    data-ai-hint={item.product.imageHint}
                    sizes="96px"
                />
            </div>
            <div className="flex-1 grid sm:grid-cols-2 gap-4">
                <div>
                    <Link href={`/product/${item.product.id}`} className="font-medium hover:text-primary transition-colors">
                        {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.product.category}</p>
                    <p className="sm:hidden text-base font-medium mt-2">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="flex items-center gap-2">
                        <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                            className="h-9 w-16 text-center"
                            aria-label={`Quantity for ${item.product.name}`}
                        />
                    </div>
                    <div className="hidden sm:block text-right w-20 font-medium">
                        ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.product.id)}>
                        <Trash2 className="h-5 w-5" />
                        <span className="sr-only">Remove {item.product.name}</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}
