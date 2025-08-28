'use client';

import * as React from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, MapPin, Bed, Bath, Milestone, User, Calendar, MessageSquare, Send } from 'lucide-react';
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { formatDistanceToNow } from 'date-fns';

import { getPropertyById } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { DatePicker } from '@/components/ui/date-picker';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { Review } from '@/lib/types';
import { AmenityIcon } from '@/components/amenity-icon';


const reviewSchema = z.object({
  rating: z.number().min(1, "Rating is required").max(5),
  comment: z.string().min(10, "Comment must be at least 10 characters long."),
});

type ReviewFormData = z.infer<typeof reviewSchema>;


export default function PropertyDetailPage({ params: paramsPromise }: { params: { id: string } }) {
  const params = React.use(paramsPromise as unknown as Promise<{ id: string }>);
  const property = getPropertyById(params.id);
  const [checkInDate, setCheckInDate] = React.useState<Date | undefined>();
  const [checkOutDate, setCheckOutDate] = React.useState<Date | undefined>();
  const { toast } = useToast();

  const { register, handleSubmit, control, setValue, formState: { errors }, reset } = useForm<ReviewFormData>({
      resolver: zodResolver(reviewSchema),
      defaultValues: { rating: 0, comment: "" },
  });
  
  const [hoveredRating, setHoveredRating] = React.useState(0);
  const [reviews, setReviews] = React.useState<Review[]>(property?.reviews || []);

  const handleReviewSubmit = async (data: ReviewFormData) => {
    try {
      const response = await fetch(`/api/properties/${property?.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to submit review');
      }
      
      const newReview = await response.json();

      // Optimistically update UI
      setReviews(prevReviews => [newReview.review, ...prevReviews]);

      toast({
        title: "Review Submitted",
        description: "Thank you for your feedback!",
      });
      reset();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: error.message,
      });
    }
  };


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
              <span className="text-sm">({property.reviewsCount} reviews)</span>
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
                    <AmenityIcon iconName={amenity.icon} className="h-5 w-5 mr-3 text-primary" />
                    <span className="text-sm">{amenity.name}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Reviews ({reviews.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {reviews.map(review => (
                  <div key={review.id} className="flex space-x-4">
                    <Avatar>
                      <AvatarImage src={review.user.avatar} alt={review.user.name} />
                      <AvatarFallback>{review.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{review.user.name}</p>
                          <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(review.date), { addSuffix: true })}</p>
                        </div>
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star key={star} className={cn("w-4 h-4", star <= review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300")} />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-foreground/80">{review.comment}</p>
                    </div>
                  </div>
                ))}
                {reviews.length === 0 && <p className="text-muted-foreground text-sm">No reviews yet. Be the first to leave one!</p>}
              </CardContent>
            </Card>

            {/* Leave a Review Form */}
             <Card className="mt-8">
              <CardHeader>
                <CardTitle>Leave a Review</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(handleReviewSubmit)} className="space-y-4">
                  <div>
                    <Label>Rating</Label>
                    <Controller
                      name="rating"
                      control={control}
                      render={({ field }) => (
                        <div className="flex items-center gap-1 mt-1" onMouseLeave={() => setHoveredRating(0)}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={cn(
                                "w-6 h-6 cursor-pointer transition-colors",
                                star <= (hoveredRating || field.value)
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-gray-300"
                              )}
                              onClick={() => setValue("rating", star, { shouldValidate: true })}
                              onMouseEnter={() => setHoveredRating(star)}
                            />
                          ))}
                        </div>
                      )}
                    />
                    {errors.rating && <p className="text-sm text-destructive mt-1">{errors.rating.message}</p>}
                  </div>

                  <div>
                    <Label htmlFor="comment">Comment</Label>
                    <Textarea
                      id="comment"
                      placeholder="Share your experience with this property..."
                      {...register("comment")}
                      className="mt-1"
                    />
                    {errors.comment && <p className="text-sm text-destructive mt-1">{errors.comment.message}</p>}
                  </div>
                  <Button type="submit" className="w-full sm:w-auto">
                    <Send className="mr-2 h-4 w-4" />
                    Submit Review
                  </Button>
                </form>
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
