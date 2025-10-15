import { z } from 'zod';

/**
 * ZOD - Walidacja Schematów
 * 
 * Zod pozwala na:
 * 1. Type-safe walidację danych w runtime
 * 2. Automatyczne generowanie TypeScript types
 * 3. Czytelne błędy walidacji
 */

// Schema dla danych pokoju
export const roomSchema = z.object({
  id: z.number(),
  name: z.string().min(1, 'Nazwa pokoju jest wymagana'),
  description: z.string(),
  pricePerNight: z.number().positive('Cena musi być dodatnia'),
  rating: z.number().min(1).max(5),
  imageUrl: z.string().url('Nieprawidłowy URL obrazu'),
  amenities: z.array(z.string()),
  roomType: z.string(),
  size: z.string(),
  maxGuests: z.number().positive(),
  bedType: z.string(),
});

// Bazowy schema dla formularza rezerwacji (bez refine - żeby można było extend)
const baseBookingFormSchema = z.object({
  roomId: z.number(),
  guestName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters'),
  email: z
    .string()
    .email('Invalid email address')
    .min(1, 'Email is required'),
  checkIn: z
    .string()
    .min(1, 'Check-in date is required')
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, 'Check-in date cannot be in the past'),
  checkOut: z.string().min(1, 'Check-out date is required'),
  guests: z
    .number()
    .int('Number of guests must be a whole number')
    .min(1, 'Minimum 1 guest')
    .max(10, 'Maximum 10 guests'),
});

// Schema dla formularza z walidacją dat
export const bookingFormSchema = baseBookingFormSchema.refine(
  (data) => {
    const checkIn = new Date(data.checkIn);
    const checkOut = new Date(data.checkOut);
    return checkOut > checkIn;
  },
  {
    message: 'Check-out date must be later than check-in date',
    path: ['checkOut'],
  }
);

// Schema dla rezerwacji (extends base schema)
export const bookingSchema = baseBookingFormSchema.extend({
  id: z.string(),
  createdAt: z.string(),
  totalPrice: z.number(),
  status: z.enum(['pending', 'paid', 'cancelled']).default('pending'),
});

// Automatyczne generowanie TypeScript types z Zod schemas
export type Room = z.infer<typeof roomSchema>;
export type BookingFormData = z.infer<typeof bookingFormSchema>;
export type Booking = z.infer<typeof bookingSchema>;

