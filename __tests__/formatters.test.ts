import { capitalize, truncate, formatImageUrl } from '../src/utils/formatters';

describe('Formatters', () => {
  describe('capitalize', () => {
    it('should capitalize the first character of a string', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    it('should handle empty strings safely', () => {
      expect(capitalize('')).toBe('');
    });
  });

  describe('truncate', () => {
    it('should truncate strings longer than maxLength', () => {
      expect(truncate('Hello, world!', 5)).toBe('Hello...');
    });

    it('should return the original string if shorter than or equal to maxLength', () => {
      expect(truncate('Hello', 10)).toBe('Hello');
      expect(truncate('Hello', 5)).toBe('Hello');
    });
  });

  describe('formatImageUrl', () => {
    it('should format picsum image url correctly', () => {
      const url = formatImageUrl('102', 400, 300);
      expect(url).toBe('https://picsum.photos/id/102/400/300');
    });
  });
});
