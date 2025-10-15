import { formatDate, isPastDate } from '@/utils/dateUtils';

describe('Date Utils', () => {
  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-12-25T10:30:00Z');
      const formatted = formatDate(date);
      // Test that it returns a formatted string (locale may vary)
      expect(typeof formatted).toBe('string');
      expect(formatted).toContain('2024');
    });

    it('should handle different date formats', () => {
      const date1 = new Date('2024-01-01');
      const date2 = new Date('2024-06-15');
      
      expect(typeof formatDate(date1)).toBe('string');
      expect(typeof formatDate(date2)).toBe('string');
      expect(formatDate(date1)).toContain('2024');
      expect(formatDate(date2)).toContain('2024');
    });
  });

  describe('isPastDate', () => {
    it('should return true for past dates', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      expect(isPastDate(yesterday)).toBe(true);
    });

    it('should return false for future dates', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      expect(isPastDate(tomorrow)).toBe(false);
    });

    it('should return false for today', () => {
      const today = new Date();
      today.setHours(12, 0, 0, 0); // Set to noon to avoid timezone issues
      
      expect(isPastDate(today)).toBe(false);
    });
  });
});
