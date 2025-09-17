
"use client";

import { useCart } from "@/hooks/use-cart";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CreditCard, Landmark } from "lucide-react";

function OrderSummary() {
    const { cartItems, cartTotal } = useCart();
  
    return (
      <Card className="sticky top-24">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 rounded-md overflow-hidden border">
                        <Image
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                        />
                    </div>
                    <div>
                        <p className="font-medium">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                </div>
                <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <Separator />
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>$5.00</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>$0.00</span>
            </div>
          </div>
          <Separator />
           <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${(cartTotal + 5).toFixed(2)}</span>
            </div>
        </CardContent>
         <CardFooter>
            <div className="w-full space-y-2">
                <div className="flex gap-2">
                    <Input placeholder="Coupon code" />
                    <Button variant="outline">Apply</Button>
                </div>
            </div>
        </CardFooter>
      </Card>
    );
}

export default function CheckoutPage() {
    return (
      <div className="container py-8 md:py-12">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Checkout</h1>
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Shipping Information</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <Input id="firstName" placeholder="John" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input id="lastName" placeholder="Doe" />
                        </div>
                         <div className="md:col-span-2 space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input id="address" placeholder="123 Main St" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="city">City</Label>
                            <Input id="city" placeholder="Anytown" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="state">State</Label>
                            <Input id="state" placeholder="CA" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="zip">ZIP Code</Label>
                            <Input id="zip" placeholder="12345" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="country">Country</Label>
                            <Input id="country" placeholder="USA" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Shipping Method</CardTitle>
                    </CardHeader>
                     <CardContent>
                        <RadioGroup defaultValue="standard" className="space-y-4">
                            <Label className="flex items-center gap-4 border p-4 rounded-md has-[:checked]:bg-muted has-[:checked]:border-primary transition-all cursor-pointer">
                                <RadioGroupItem value="standard" id="standard" />
                                <div className="flex-1">
                                    <p className="font-medium">Standard Shipping</p>
                                    <p className="text-sm text-muted-foreground">5-7 business days</p>
                                </div>
                                <p className="font-medium">$5.00</p>
                            </Label>
                             <Label className="flex items-center gap-4 border p-4 rounded-md has-[:checked]:bg-muted has-[:checked]:border-primary transition-all cursor-pointer">
                                <RadioGroupItem value="express" id="express" />
                                <div className="flex-1">
                                    <p className="font-medium">Express Shipping</p>
                                    <p className="text-sm text-muted-foreground">1-3 business days</p>
                                </div>
                                <p className="font-medium">$15.00</p>
                            </Label>
                        </RadioGroup>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Payment</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible defaultValue="card">
                           <AccordionItem value="card">
                             <AccordionTrigger className="font-medium">
                                <div className="flex items-center gap-2">
                                  <CreditCard className="h-5 w-5" /> Credit Card
                                </div>
                              </AccordionTrigger>
                             <AccordionContent className="pt-4 space-y-4">
                                <div className="space-y-2">
                                  <Label htmlFor="cardNumber">Card Number</Label>
                                  <Input id="cardNumber" placeholder="**** **** **** ****" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="expiryDate">Expiry Date</Label>
                                    <Input id="expiryDate" placeholder="MM/YY" />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="cvc">CVC</Label>
                                    <Input id="cvc" placeholder="123" />
                                  </div>
                                </div>
                             </AccordionContent>
                           </AccordionItem>
                           <AccordionItem value="bank">
                             <AccordionTrigger className="font-medium">
                                <div className="flex items-center gap-2">
                                    <Landmark className="h-5 w-5" /> Bank Transfer
                                </div>
                            </AccordionTrigger>
                             <AccordionContent className="pt-4">
                               <p className="text-muted-foreground">Select a bank to continue with the payment.</p>
                             </AccordionContent>
                           </AccordionItem>
                        </Accordion>
                    </CardContent>
                </Card>
                 <Button size="lg" className="w-full">Place Order</Button>
            </div>
            <div className="lg:col-span-1">
                <OrderSummary />
            </div>
        </div>
      </div>
    );
  }
