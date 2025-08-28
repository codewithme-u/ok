'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import type { Property } from '@/lib/types';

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

type FeaturedPropertiesProps = {
    properties: Property[];
};

export function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
        </div>
    );
}
