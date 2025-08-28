import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getPropertyById } from '@/lib/mock-data';

const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10),
});

// This is a mock function. In a real app, you'd get the user from their JWT token.
const getAuthenticatedUser = () => ({
  id: 'customer3',
  name: 'Alex Doe',
  avatar: 'https://picsum.photos/seed/user3/100/100',
});

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const propertyId = params.id;
    const property = getPropertyById(propertyId);

    if (!property) {
      return NextResponse.json({ message: 'Property not found' }, { status: 404 });
    }
    
    // In a real app, you would verify the JWT from the request headers/cookies here
    // to ensure the user is authenticated.
    const user = getAuthenticatedUser();
    if (!user) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = reviewSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ message: 'Invalid input', errors: validation.error.errors }, { status: 400 });
    }

    const { rating, comment } = validation.data;

    const newReview = {
      id: `rev${Date.now()}`,
      user: {
        id: user.id,
        name: user.name,
        avatar: user.avatar,
      },
      rating,
      comment,
      date: new Date().toISOString(),
    };

    // In a real app, you would save this newReview to your database
    // and associate it with the property. For this demo, we'll just log it
    // and return it to the client for an optimistic update.
    console.log('New review submitted for property', propertyId, newReview);

    return NextResponse.json({ message: 'Review added successfully', review: newReview }, { status: 201 });

  } catch (error) {
    console.error('Failed to post review:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
