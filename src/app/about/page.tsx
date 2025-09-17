
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Target, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">About DobbyShop</h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">
            Welcome to DobbyShop — where shopping is easy, fun, and just a click away! We bring you the best products, from electronics to fashion and everything in between, all at great prices.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg border">
            <Image
              src="https://picsum.photos/seed/shop-team/800/600"
              alt="The DobbyShop Team"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint="team collaboration"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded in the whirlwind of 2024, DobbyShop was born from a single, powerful idea: to build a shopping experience that feels personal, exciting, and full of discovery. We saw a world of endless products but a lack of connection. We set out to change that.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From day one, our mission has been to curate a collection that blends quality craftsmanship with modern innovation. We partner with passionate creators and trusted brands to bring you items that don't just fill a need, but also tell a story.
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
                        <CardTitle className="text-xl mb-2">Uncompromising Quality</CardTitle>
                        <CardDescription>We are relentless in our pursuit of excellence. Every product is hand-picked and rigorously tested to ensure it meets our highest standards of quality and durability.</CardDescription>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                            <Users className="h-8 w-8" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Community Focused</CardTitle>
                        <CardDescription>You are at the core of our universe. We are committed to building a vibrant community and providing a seamless, delightful experience from browsing to unboxing.</CardDescription>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                            <Target className="h-8 w-8" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Inspired Curation</CardTitle>
                        <CardDescription>We live at the intersection of technology and design. Our passion is discovering unique, innovative, and beautifully crafted products that enhance your life.</CardDescription>
                    </CardContent>
                </Card>
            </div>
        </div>

      </div>
    </div>
  );
}
