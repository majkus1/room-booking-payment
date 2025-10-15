import Stripe from 'stripe';

// Server-side Stripe (API routes)
export const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-09-30.clover',
    })
  : null;

// Client-side Stripe (browser)
export const getStripe = () => {
  if (typeof window !== 'undefined') {
    const { loadStripe } = require('@stripe/stripe-js');
    return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
  }
  return null;
};

export interface CreateCheckoutSessionData {
  bookingId: string;
  roomName: string;
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
}

export async function createCheckoutSession(data: CreateCheckoutSessionData) {
  if (!stripe) {
    return { success: false, error: 'Stripe nie jest skonfigurowany' };
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur', // Euro
            product_data: {
              name: `Booking: ${data.roomName}`,
              description: `Check-in: ${new Date(data.checkIn).toLocaleDateString('en-US')} - Check-out: ${new Date(data.checkOut).toLocaleDateString('en-US')}`,
            },
            unit_amount: data.totalPrice * 100, // Stripe uses cents for EUR
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/booking/cancel?booking_id=${data.bookingId}`,
      customer_email: data.guestEmail,
      metadata: {
        bookingId: data.bookingId,
        guestName: data.guestName,
        roomName: data.roomName,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
      },
    });

    return { success: true, sessionId: session.id, url: session.url };
  } catch (error) {
    console.error('Błąd podczas tworzenia Checkout Session:', error);
    return { success: false, error: error };
  }
}
