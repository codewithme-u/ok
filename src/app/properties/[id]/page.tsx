'use client';

import * as React from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, MapPin, Bed, Bath, Milestone, User, Calendar, MessageSquare, Users } from 'lucide-react';

import { getPropertyById } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { DatePicker } from '@/components/ui/date-picker';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';


export default function PropertyDetailPage({ params: paramsPromise }: { params: { id: string } }) {
  const params = React.use(paramsPromise as unknown as Promise<{ id: string }>);
  const property = getPropertyById(params.id);
  const [checkInDate, setCheckInDate] = React.useState<Date | undefined>();
  const [checkOutDate, setCheckOutDate] = React.useState<Date | undefined>();


  if (!property) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter !font-headline">{property.title}</h1>
          <div className="flex items-center text-muted-foreground mt-2 flex-wrap gap-x-4 gap-y-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-semibold">{property.rating}</span>
              <span className="text-sm">({property.reviews} reviews)</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{property.address}</span>
            </div>
          </div>
        </div>

        {/* Image Carousel */}
        <Carousel className="w-full mb-8" opts={{ loop: true }}>
          <CarouselContent>
            {property.images.map((img, index) => (
              <CarouselItem key={index}>
                <div className="relative h-[300px] md:h-[500px] w-full overflow-hidden rounded-lg">
                  <Image src={img} alt={`${property.title} image ${index + 1}`} fill className="object-cover" data-ai-hint="house interior" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{property.propertyType} in {property.city}</CardTitle>
                <div className="flex items-center text-muted-foreground pt-2">
                  <div className="flex items-center pr-4 border-r"><Bed className="w-4 h-4 mr-2" />{property.bedrooms} Bedrooms</div>
                  <div className="flex items-center px-4 border-r"><Bath className="w-4 h-4 mr-2" />{property.bathrooms} Bathrooms</div>
                  <div className="flex items-center pl-4"><Milestone className="w-4 h-4 mr-2" />{property.areaSqFt} sq.ft.</div>
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                <p className="text-foreground/80">{property.description}</p>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map(amenity => (
                  <div key={amenity.id} className="flex items-center">
                    <amenity.icon className="h-5 w-5 mr-3 text-primary" />
                    <span className="text-sm">{amenity.name}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Meet the Owner</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center space-x-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={property.owner.avatar} alt={property.owner.name} />
                        <AvatarFallback><User /></AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold text-lg">{property.owner.name}</h3>
                        <p className="text-muted-foreground">{property.owner.role}</p>
                    </div>
                </CardContent>
            </Card>
          </div>

          {/* Sidebar Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <Card className="shadow-lg">
                <CardHeader>
                  <p className="text-2xl font-bold text-primary">NPR {property.pricePerMonth.toLocaleString()} <span className="text-base font-normal text-muted-foreground">/ month</span></p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="check-in">Check-in</Label>
                      <DatePicker date={checkInDate} setDate={setCheckInDate} placeholder="Select date" />
                    </div>
                    <div>
                      <Label htmlFor="check-out">Check-out</Label>
                      <DatePicker date={checkOutDate} setDate={setCheckOutDate} placeholder="Select date" />
                    </div>
                  </div>
                   <div>
                      <Label htmlFor="guests">Guests</Label>
                      <Input id="guests" type="number" placeholder="e.g. 2" min="1" />
                    </div>
                  <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Calendar className="mr-2 h-4 w-4" /> Request to Book
                  </Button>
                  <Button size="lg" variant="outline" className="w-full">
                    <MessageSquare className="mr-2 h-4 w-4" /> Request a Meeting
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
