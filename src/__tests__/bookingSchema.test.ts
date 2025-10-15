import { bookingFormSchema, roomSchema } from '@/schemas/bookingSchema';

describe('Booking Schemas', () => {
  describe('roomSchema', () => {
    it('should validate a valid room', () => {
      const validRoom = {
        id: 1,
        name: 'Deluxe Suite',
        description: 'Luxury room with city view',
        pricePerNight: 200,
        rating: 4.5,
        imageUrl: 'https://example.com/image.jpg',
        amenities: ['WiFi', 'TV', 'Minibar'],
        roomType: 'Suite',
        size: '50 m²',
        maxGuests: 4,
        bedType: 'King Size',
      };

      const result = roomSchema.safeParse(validRoom);
      expect(result.success).toBe(true);
    });

    it('should reject invalid room data', () => {
      const invalidRoom = {
        id: 'not-a-number',
        name: '',
        pricePerNight: -100,
        rating: 6, // Invalid rating > 5
      };

      const result = roomSchema.safeParse(invalidRoom);
      expect(result.success).toBe(false);
    });
  });

  describe('bookingFormSchema', () => {
    it('should validate valid booking form data', () => {
      // Use future dates to avoid past date validation
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 30);
      const futureDateString = futureDate.toISOString().split('T')[0];
      
      const futureDate2 = new Date();
      futureDate2.setDate(futureDate2.getDate() + 32);
      const futureDate2String = futureDate2.toISOString().split('T')[0];

      const validBooking = {
        roomId: 1,
        guestName: 'John Doe',
        email: 'john@example.com',
        checkIn: futureDateString,
        checkOut: futureDate2String,
        guests: 2,
      };

      const result = bookingFormSchema.safeParse(validBooking);
      expect(result.success).toBe(true);
    });

    it('should reject booking with invalid email', () => {
      const invalidBooking = {
        roomId: 1,
        guestName: 'John Doe',
        email: 'invalid-email',
        checkIn: '2024-12-25',
        checkOut: '2024-12-27',
        guests: 2,
      };

      const result = bookingFormSchema.safeParse(invalidBooking);
      expect(result.success).toBe(false);
    });

    it('should reject booking with check-out before check-in', () => {
      const invalidBooking = {
        roomId: 1,
        guestName: 'John Doe',
        email: 'john@example.com',
        checkIn: '2024-12-27',
        checkOut: '2024-12-25', // Check-out before check-in
        guests: 2,
      };

      const result = bookingFormSchema.safeParse(invalidBooking);
      expect(result.success).toBe(false);
    });

    it('should reject booking with past check-in date', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      const pastDateString = pastDate.toISOString().split('T')[0];

      const invalidBooking = {
        roomId: 1,
        guestName: 'John Doe',
        email: 'john@example.com',
        checkIn: pastDateString,
        checkOut: '2024-12-27',
        guests: 2,
      };

      const result = bookingFormSchema.safeParse(invalidBooking);
      expect(result.success).toBe(false);
    });

    it('should reject booking with too many guests', () => {
      const invalidBooking = {
        roomId: 1,
        guestName: 'John Doe',
        email: 'john@example.com',
        checkIn: '2024-12-25',
        checkOut: '2024-12-27',
        guests: 15, // Too many guests
      };

      const result = bookingFormSchema.safeParse(invalidBooking);
      expect(result.success).toBe(false);
    });
  });
});
