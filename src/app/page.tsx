import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import dynamic from 'next/dynamic';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getFeaturedProperties } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const PropertyCard = dynamic(() => import('@/components/property-card').then(mod => mod.PropertyCard), {
  loading: () => (
      <div className="flex flex-col space-y-3">
        <Skeleton className="h-[200px] w-full rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
  ),
  ssr: false,
});


export default function Home() {
  const featuredProperties = getFeaturedProperties();

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] min-h-[400px] w-full">
        <Image
          src="https://picsum.photos/1920/1080"
          alt="Beautiful modern house"
          data-ai-hint="modern house exterior"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter !font-headline">
            Find Your Next Home in Nepal
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Discover the perfect rental property with Nayaawas Connect. Your dream home is just a click away.
          </p>
          <Card className="mt-8 w-full max-w-2xl bg-white/20 backdrop-blur-sm border-white/30">
            <CardContent className="p-4">
              <form className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative w-full">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter a city or area..."
                    className="w-full pl-10 h-12 text-base"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto h-12 bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Search className="mr-2 h-5 w-5" />
                  Search
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold tracking-tighter !font-headline">Featured Properties</h2>
            <Button asChild variant="link" className="text-primary">
              <Link href="/properties">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
