import { describe, it, expect } from 'vitest';
import {
  calculateHoldingGain,
  calculateAnnualDividend,
  calculatePortfolioMetrics,
  enrichHolding,
  isValidTicker,
  isValidShares,
  isValidPrice,
  calculateWeightedBeta,
} from './calculations';
import type { HoldingWithMetrics, Holding, MarketData } from '../types';

describe('calculations', () => {
  describe('calculateHoldingGain', () => {
    it('should calculate positive gain correctly', () => {
      const result = calculateHoldingGain(100, 10, 15);
      expect(result.gain).toBe(500);
      expect(result.gainPercent).toBe(50);
    });

    it('should calculate negative gain (loss) correctly', () => {
      const result = calculateHoldingGain(100, 15, 10);
      expect(result.gain).toBe(-500);
      expect(result.gainPercent).toBeCloseTo(-33.33, 1);
    });

    it('should handle zero cost basis', () => {
      const result = calculateHoldingGain(100, 0, 10);
      expect(result.gain).toBe(1000);
      expect(result.gainPercent).toBe(0);
    });
  });

  describe('calculateAnnualDividend', () => {
    it('should calculate annual dividend correctly', () => {
      expect(calculateAnnualDividend(100, 4.09)).toBe(409);
    });

    it('should handle zero dividend', () => {
      expect(calculateAnnualDividend(100, 0)).toBe(0);
    });
  });

  describe('calculateWeightedBeta', () => {
    it('should calculate weighted beta correctly', () => {
      const holdings: HoldingWithMetrics[] = [
        {
          id: '1',
          ticker: 'VTI',
          shares: 100,
          purchasePrice: 100,
          dateAdded: '2024-01-01',
          marketData: { ticker: 'VTI', name: 'Test', currentPrice: 100, beta: 1.0, dividendYield: 0.01, dividendPerShare: 1, returns: { ytd: 0, oneYear: 0, threeYear: 0, fiveYear: 0 }, lastUpdated: '' },
          currentValue: 10000,
          gain: 0,
          gainPercent: 0,
          weight: 0.5,
          annualDividend: 100,
        },
        {
          id: '2',
          ticker: 'BND',
          shares: 100,
          purchasePrice: 100,
          dateAdded: '2024-01-01',
          marketData: { ticker: 'BND', name: 'Test', currentPrice: 100, beta: 0.2, dividendYield: 0.03, dividendPerShare: 3, returns: { ytd: 0, oneYear: 0, threeYear: 0, fiveYear: 0 }, lastUpdated: '' },
          currentValue: 10000,
          gain: 0,
          gainPercent: 0,
          weight: 0.5,
          annualDividend: 300,
        },
      ];
      const beta = calculateWeightedBeta(holdings);
      expect(beta).toBeCloseTo(0.6, 2);
    });

    it('should return 0 for empty holdings', () => {
      expect(calculateWeightedBeta([])).toBe(0);
    });
  });

  describe('enrichHolding', () => {
    it('should enrich holding with market data', () => {
      const holding: Holding = {
        id: '1',
        ticker: 'VTI',
        shares: 100,
        purchasePrice: 250,
        dateAdded: '2024-01-01',
      };
      const marketData: MarketData = {
        ticker: 'VTI',
        name: 'Vanguard Total Stock',
        currentPrice: 280,
        beta: 1.0,
        dividendYield: 0.015,
        dividendPerShare: 4.2,
        returns: { ytd: 10, oneYear: 15, threeYear: 8, fiveYear: 12 },
        lastUpdated: '2024-01-01',
      };

      const result = enrichHolding(holding, marketData, 28000);

      expect(result.currentValue).toBe(28000);
      expect(result.gain).toBe(3000);
      expect(result.gainPercent).toBe(12);
      expect(result.weight).toBe(1);
      expect(result.annualDividend).toBe(420);
    });

    it('should use purchase price when no market data', () => {
      const holding: Holding = {
        id: '1',
        ticker: 'VTI',
        shares: 100,
        purchasePrice: 250,
        dateAdded: '2024-01-01',
      };

      const result = enrichHolding(holding, null, 25000);

      expect(result.currentValue).toBe(25000);
      expect(result.gain).toBe(0);
      expect(result.gainPercent).toBe(0);
    });
  });

  describe('validation functions', () => {
    describe('isValidTicker', () => {
      it('should accept valid tickers', () => {
        expect(isValidTicker('VTI')).toBe(true);
        expect(isValidTicker('A')).toBe(true);
        expect(isValidTicker('SCHD')).toBe(true);
        expect(isValidTicker('vti')).toBe(true);
      });

      it('should reject invalid tickers', () => {
        expect(isValidTicker('')).toBe(false);
        expect(isValidTicker('TOOLONG')).toBe(false);
        expect(isValidTicker('V1I')).toBe(false);
        expect(isValidTicker('VT-I')).toBe(false);
      });
    });

    describe('isValidShares', () => {
      it('should accept valid share counts', () => {
        expect(isValidShares(1)).toBe(true);
        expect(isValidShares(100)).toBe(true);
        expect(isValidShares(1000000)).toBe(true);
        expect(isValidShares(0.5)).toBe(true);
      });

      it('should reject invalid share counts', () => {
        expect(isValidShares(0)).toBe(false);
        expect(isValidShares(-1)).toBe(false);
        expect(isValidShares(1000001)).toBe(false);
        expect(isValidShares(NaN)).toBe(false);
      });
    });

    describe('isValidPrice', () => {
      it('should accept valid prices', () => {
        expect(isValidPrice(1)).toBe(true);
        expect(isValidPrice(250.50)).toBe(true);
        expect(isValidPrice(100000)).toBe(true);
      });

      it('should reject invalid prices', () => {
        expect(isValidPrice(0)).toBe(false);
        expect(isValidPrice(-10)).toBe(false);
        expect(isValidPrice(100001)).toBe(false);
        expect(isValidPrice(NaN)).toBe(false);
      });
    });
  });

  describe('calculatePortfolioMetrics', () => {
    it('should calculate complete portfolio metrics', () => {
      const holdings: HoldingWithMetrics[] = [
        {
          id: '1',
          ticker: 'VTI',
          shares: 100,
          purchasePrice: 200,
          dateAdded: '2024-01-01',
          marketData: { ticker: 'VTI', name: 'Test', currentPrice: 250, beta: 1.0, dividendYield: 0.015, dividendPerShare: 3.75, returns: { ytd: 0, oneYear: 0, threeYear: 0, fiveYear: 0 }, lastUpdated: '' },
          currentValue: 25000,
          gain: 5000,
          gainPercent: 25,
          weight: 1,
          annualDividend: 375,
        },
      ];

      const metrics = calculatePortfolioMetrics(holdings);

      expect(metrics.totalValue).toBe(25000);
      expect(metrics.totalCost).toBe(20000);
      expect(metrics.totalGain).toBe(5000);
      expect(metrics.totalGainPercent).toBe(25);
      expect(metrics.weightedBeta).toBe(1.0);
      expect(metrics.totalDividendIncome).toBe(375);
      expect(metrics.weightedDividendYield).toBeCloseTo(1.5, 2);
    });
  });
});
