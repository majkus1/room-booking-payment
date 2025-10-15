import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Booking } from '@/schemas/bookingSchema';

/**
 * ZUSTAND - Prosty i Lekki State Management
 * 
 * Zustand to alternatywa dla Redux - prostsza i lżejsza.
 * Używamy jej do globalnego stanu, który NIE pochodzi z API.
 * 
 * Kiedy używać Zustand vs RTK Query:
 * - RTK Query: dane z API (hotele, użytkownicy, etc.)
 * - Zustand: lokalny stan UI (koszyk, filtry, preferencje)
 * 
 * PERSIST MIDDLEWARE:
 * Automatycznie zapisuje state do localStorage
 * Po odświeżeniu strony - dane są zachowane!
 */

interface BookingState {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  removeBooking: (bookingId: string) => void;
  updateBookingStatus: (bookingId: string, status: 'pending' | 'paid' | 'cancelled') => void;
  clearBookings: () => void;
  getTotalPrice: () => number;
}

/**
 * Hook Zustand z persist middleware
 * - Zapisuje automatycznie do localStorage
 * - Przywraca po odświeżeniu strony
 * - Działa cross-tab (synchronizacja między kartami!)
 */
export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: [],
      
      // Dodanie rezerwacji
      addBooking: (booking) =>
        set((state) => ({
          bookings: [...state.bookings, booking],
        })),
      
      // Usunięcie rezerwacji
      removeBooking: (bookingId) =>
        set((state) => ({
          bookings: state.bookings.filter((b) => b.id !== bookingId),
        })),
      
      // Aktualizacja statusu rezerwacji
      updateBookingStatus: (bookingId, status) =>
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId ? { ...b, status } : b
          ),
        })),
      
      // Wyczyszczenie wszystkich rezerwacji
      clearBookings: () => set({ bookings: [] }),
      
      // Obliczenie całkowitej ceny (selector)
      getTotalPrice: () => {
        const { bookings } = get();
        return bookings.reduce((total, booking) => total + booking.totalPrice, 0);
      },
    }),
    {
      name: 'hotel-booking-storage', // Nazwa klucza w localStorage
      storage: createJSONStorage(() => localStorage), // Używamy localStorage
    }
  )
);

