// Portfolio calculation service

import type { Holding, MarketData, PortfolioMetrics, HoldingWithMetrics } from '../types';

/**
 * Calculate weighted portfolio beta
 * Formula: β_portfolio = Σ (w_i × β_i)
 */
export function calculateWeightedBeta(holdings: HoldingWithMetrics[]): number {
  const totalValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  if (totalValue === 0) return 0;

  return holdings.reduce((beta, h) => {
    const weight = h.currentValue / totalValue;
    const holdingBeta = h.marketData?.beta ?? 1;
    return beta + weight * holdingBeta;
  }, 0);
}

/**
 * Calculate gain/loss for a single holding
 */
export function calculateHoldingGain(
  shares: number,
  purchasePrice: number,
  currentPrice: number
): { gain: number; gainPercent: number } {
  const cost = shares * purchasePrice;
  const value = shares * currentPrice;
  const gain = value - cost;
  const gainPercent = cost > 0 ? (gain / cost) * 100 : 0;
  return { gain, gainPercent };
}

/**
 * Calculate annual dividend income
 */
export function calculateAnnualDividend(
  shares: number,
  dividendPerShare: number
): number {
  return shares * dividendPerShare;
}

/**
 * Calculate complete portfolio metrics
 */
export function calculatePortfolioMetrics(
  holdings: HoldingWithMetrics[]
): PortfolioMetrics {
  const totalValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalCost = holdings.reduce(
    (sum, h) => sum + h.shares * h.purchasePrice,
    0
  );
  const totalGain = totalValue - totalCost;
  const totalGainPercent = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;
  const weightedBeta = calculateWeightedBeta(holdings);
  const totalDividendIncome = holdings.reduce(
    (sum, h) => sum + h.annualDividend,
    0
  );
  const weightedDividendYield =
    totalValue > 0 ? (totalDividendIncome / totalValue) * 100 : 0;

  return {
    totalValue,
    totalCost,
    totalGain,
    totalGainPercent,
    weightedBeta,
    totalDividendIncome,
    weightedDividendYield,
  };
}

/**
 * Enrich a holding with calculated metrics
 */
export function enrichHolding(
  holding: Holding,
  marketData: MarketData | null,
  totalPortfolioValue: number
): HoldingWithMetrics {
  const currentPrice = marketData?.currentPrice ?? holding.purchasePrice;
  const currentValue = holding.shares * currentPrice;
  const { gain, gainPercent } = calculateHoldingGain(
    holding.shares,
    holding.purchasePrice,
    currentPrice
  );
  const weight = totalPortfolioValue > 0 ? currentValue / totalPortfolioValue : 0;
  const annualDividend = calculateAnnualDividend(
    holding.shares,
    marketData?.dividendPerShare ?? 0
  );

  return {
    ...holding,
    marketData,
    currentValue,
    gain,
    gainPercent,
    weight,
    annualDividend,
  };
}

/**
 * Validate ticker format (1-5 uppercase letters)
 */
export function isValidTicker(ticker: string): boolean {
  return /^[A-Z]{1,5}$/.test(ticker.toUpperCase());
}

/**
 * Validate share count (positive number, max 1M)
 */
export function isValidShares(value: number): boolean {
  return !isNaN(value) && value > 0 && value <= 1000000;
}

/**
 * Validate price (positive number, max 100K)
 */
export function isValidPrice(value: number): boolean {
  return !isNaN(value) && value > 0 && value <= 100000;
}
