const abs = require('../src/utils/abs');

describe('abs', () => {
  test('should return the absolute value of a positive number', () => {
    expect(abs(5)).toBe(5);
  });

  test('should return the absolute value of a negative number', () => {
    expect(abs(-5)).toBe(5);
  });

  test('should return 0 when given 0', () => {
    expect(abs(0)).toBe(0);
  });
});