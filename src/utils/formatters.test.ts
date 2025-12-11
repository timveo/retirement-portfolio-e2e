import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  formatPercent,
  formatGainLoss,
  formatBeta,
  formatCompact,
} from './formatters';

describe('formatters', () => {
  describe('formatCurrency', () => {
    it('should format positive numbers correctly', () => {
      expect(formatCurrency(1234.56)).toBe('$1,234.56');
      expect(formatCurrency(1000000)).toBe('$1,000,000.00');
    });

    it('should format negative numbers correctly', () => {
      expect(formatCurrency(-500)).toBe('-$500.00');
    });

    it('should format zero correctly', () => {
      expect(formatCurrency(0)).toBe('$0.00');
    });
  });

  describe('formatPercent', () => {
    it('should format positive percentages with + sign', () => {
      expect(formatPercent(15.5)).toBe('+15.50%');
    });

    it('should format negative percentages', () => {
      expect(formatPercent(-8.25)).toBe('-8.25%');
    });

    it('should respect decimal places', () => {
      expect(formatPercent(10.123, 1)).toBe('+10.1%');
    });
  });

  describe('formatGainLoss', () => {
    it('should format positive gain with green color', () => {
      const result = formatGainLoss(1500);
      expect(result.text).toBe('+$1,500.00');
      expect(result.colorClass).toBe('text-green-600');
    });

    it('should format negative loss with red color', () => {
      const result = formatGainLoss(-500);
      expect(result.text).toBe('-$500.00');
      expect(result.colorClass).toBe('text-red-600');
    });
  });

  describe('formatBeta', () => {
    it('should classify low beta as conservative', () => {
      const result = formatBeta(0.5);
      expect(result.text).toBe('0.50');
      expect(result.level).toBe('conservative');
      expect(result.colorClass).toBe('text-green-600');
    });

    it('should classify medium beta as moderate', () => {
      const result = formatBeta(1.1);
      expect(result.text).toBe('1.10');
      expect(result.level).toBe('moderate');
      expect(result.colorClass).toBe('text-yellow-600');
    });

    it('should classify high beta as aggressive', () => {
      const result = formatBeta(1.5);
      expect(result.text).toBe('1.50');
      expect(result.level).toBe('aggressive');
      expect(result.colorClass).toBe('text-red-600');
    });
  });

  describe('formatCompact', () => {
    it('should abbreviate millions', () => {
      expect(formatCompact(1500000)).toBe('$1.5M');
    });

    it('should abbreviate thousands', () => {
      expect(formatCompact(25000)).toBe('$25.0K');
    });

    it('should not abbreviate small numbers', () => {
      expect(formatCompact(500)).toBe('$500.00');
    });
  });
});
