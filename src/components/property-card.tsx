import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Bed, Bath, Milestone, Star } from 'lucide-react';
import type { Property } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0 relative h-48">
          <Image
            src={property.images[0]}
            alt={property.title}
            data-ai-hint="house exterior"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Badge variant="secondary" className="absolute top-2 right-2">{property.propertyType}</Badge>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
            {property.title}
          </CardTitle>
          <div className="flex items-center text-muted-foreground text-sm mb-3">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{property.address}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
             <div className="flex items-center" title="Bedrooms">
              <Bed className="w-4 h-4 mr-1"/> {property.bedrooms}
            </div>
             <div className="flex items-center" title="Bathrooms">
              <Bath className="w-4 h-4 mr-1"/> {property.bathrooms}
            </div>
            <div className="flex items-center" title="Area">
              <Milestone className="w-4 h-4 mr-1" /> {property.areaSqFt} sq.ft.
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 bg-muted/50 flex justify-between items-center">
            <div>
                 <p className="text-xl font-bold text-primary">NPR {property.pricePerMonth.toLocaleString()}</p>
                 <p className="text-xs text-muted-foreground">/ month</p>
            </div>
             <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500"/>
                <span className="font-semibold">{property.rating}</span>
                <span className="text-xs text-muted-foreground">({property.reviewsCount})</span>
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
