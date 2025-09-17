
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Target, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">About ShopWave</h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">
            Your destination for quality products, curated with passion and delivered with care. We are committed to bringing you the best shopping experience possible.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg border">
            <Image
              src="https://picsum.photos/seed/shop-team/800/600"
              alt="The ShopWave Team"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint="team collaboration"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 2024, ShopWave started with a simple idea: to make high-quality, unique products accessible to everyone. We noticed a gap in the market for an e-commerce store that not only sells great items but also builds a community around a shared passion for design, technology, and conscious living.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From our humble beginnings, we've grown into a bustling online marketplace, connecting customers with amazing products from around the world. Our journey is one of continuous improvement, driven by customer feedback and a desire to innovate.
            </p>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-10">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <Card>
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                            <Award className="h-8 w-8" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Quality First</CardTitle>
                        <CardDescription>We are relentless in our pursuit of quality. Every product in our catalog is carefully selected and tested to meet our high standards.</CardDescription>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                            <Users className="h-8 w-8" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Customer Centric</CardTitle>
                        <CardDescription>You are at the heart of everything we do. We strive to provide exceptional service and a seamless shopping experience from start to finish.</CardDescription>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                            <Target className="h-8 w-8" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Innovation & Passion</CardTitle>
                        <CardDescription>We are passionate about finding the latest trends and most innovative products. Our curation is a testament to our love for great design.</CardDescription>
                    </CardContent>
                </Card>
            </div>
        </div>

      </div>
    </div>
  );
}
