import { renderHook, act } from '@testing-library/react';
import { useBookingStore } from '@/store/bookingStore';
import { Booking } from '@/schemas/bookingSchema';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('BookingStore', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    // Reset store state
    useBookingStore.getState().clearBookings();
  });

  it('should add a booking', () => {
    const { result } = renderHook(() => useBookingStore());
    
    const mockBooking: Booking = {
      id: '1',
      roomId: 1,
      guestName: 'John Doe',
      email: 'john@example.com',
      checkIn: '2024-01-01',
      checkOut: '2024-01-03',
      guests: 2,
      createdAt: '2024-01-01T00:00:00Z',
      totalPrice: 200,
      status: 'pending',
    };

    act(() => {
      result.current.addBooking(mockBooking);
    });

    expect(result.current.bookings).toHaveLength(1);
    expect(result.current.bookings[0]).toEqual(mockBooking);
  });

  it('should remove a booking', () => {
    const { result } = renderHook(() => useBookingStore());
    
    const mockBooking: Booking = {
      id: '1',
      roomId: 1,
      guestName: 'John Doe',
      email: 'john@example.com',
      checkIn: '2024-01-01',
      checkOut: '2024-01-03',
      guests: 2,
      createdAt: '2024-01-01T00:00:00Z',
      totalPrice: 200,
      status: 'pending',
    };

    act(() => {
      result.current.addBooking(mockBooking);
    });

    expect(result.current.bookings).toHaveLength(1);

    act(() => {
      result.current.removeBooking('1');
    });

    expect(result.current.bookings).toHaveLength(0);
  });

  it('should calculate total price correctly', () => {
    const { result } = renderHook(() => useBookingStore());
    
    const mockBookings: Booking[] = [
      {
        id: '1',
        roomId: 1,
        guestName: 'John Doe',
        email: 'john@example.com',
        checkIn: '2024-01-01',
        checkOut: '2024-01-03',
        guests: 2,
        createdAt: '2024-01-01T00:00:00Z',
        totalPrice: 200,
        status: 'pending',
      },
      {
        id: '2',
        roomId: 2,
        guestName: 'Jane Doe',
        email: 'jane@example.com',
        checkIn: '2024-01-05',
        checkOut: '2024-01-07',
        guests: 1,
        createdAt: '2024-01-02T00:00:00Z',
        totalPrice: 150,
        status: 'pending',
      },
    ];

    act(() => {
      mockBookings.forEach(booking => {
        result.current.addBooking(booking);
      });
    });

    expect(result.current.getTotalPrice()).toBe(350);
  });

  it('should update booking status', () => {
    const { result } = renderHook(() => useBookingStore());
    
    const mockBooking: Booking = {
      id: '1',
      roomId: 1,
      guestName: 'John Doe',
      email: 'john@example.com',
      checkIn: '2024-01-01',
      checkOut: '2024-01-03',
      guests: 2,
      createdAt: '2024-01-01T00:00:00Z',
      totalPrice: 200,
      status: 'pending',
    };

    act(() => {
      result.current.addBooking(mockBooking);
    });

    expect(result.current.bookings[0].status).toBe('pending');

    act(() => {
      result.current.updateBookingStatus('1', 'paid');
    });

    expect(result.current.bookings[0].status).toBe('paid');
  });
});
