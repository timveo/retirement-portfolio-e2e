// localStorage service for portfolio persistence

import type { Portfolio, Holding } from '../types';

const STORAGE_KEY = 'retirement-portfolio';

interface StoredData {
  version: number;
  portfolio: Portfolio;
}

/**
 * Load portfolio from localStorage
 */
export function loadPortfolio(): Portfolio {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { holdings: [], lastRefreshed: null };
    }
    const data: StoredData = JSON.parse(stored);
    return data.portfolio;
  } catch {
    console.error('Failed to load portfolio from storage');
    return { holdings: [], lastRefreshed: null };
  }
}

/**
 * Save portfolio to localStorage
 */
export function savePortfolio(portfolio: Portfolio): void {
  try {
    const data: StoredData = {
      version: 1,
      portfolio,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    console.error('Failed to save portfolio to storage');
  }
}

/**
 * Add a holding to the portfolio
 */
export function addHolding(portfolio: Portfolio, holding: Holding): Portfolio {
  return {
    ...portfolio,
    holdings: [...portfolio.holdings, holding],
  };
}

/**
 * Remove a holding from the portfolio
 */
export function removeHolding(portfolio: Portfolio, holdingId: string): Portfolio {
  return {
    ...portfolio,
    holdings: portfolio.holdings.filter((h) => h.id !== holdingId),
  };
}

/**
 * Clear all portfolio data
 */
export function clearPortfolio(): void {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Generate unique ID for holdings
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
