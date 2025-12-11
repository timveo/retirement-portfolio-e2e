// Mock market data for development (simulates Yahoo Finance API)

import type { MarketData } from '../types';

const MOCK_DATA: Record<string, MarketData> = {
  VTI: {
    ticker: 'VTI',
    name: 'Vanguard Total Stock Market ETF',
    currentPrice: 282.15,
    beta: 1.0,
    dividendYield: 0.0145,
    dividendPerShare: 4.09,
    returns: { ytd: 18.5, oneYear: 22.3, threeYear: 8.2, fiveYear: 12.1 },
    lastUpdated: new Date().toISOString(),
  },
  VOO: {
    ticker: 'VOO',
    name: 'Vanguard S&P 500 ETF',
    currentPrice: 450.23,
    beta: 1.0,
    dividendYield: 0.013,
    dividendPerShare: 5.85,
    returns: { ytd: 20.1, oneYear: 24.5, threeYear: 9.8, fiveYear: 13.2 },
    lastUpdated: new Date().toISOString(),
  },
  BND: {
    ticker: 'BND',
    name: 'Vanguard Total Bond Market ETF',
    currentPrice: 75.23,
    beta: 0.15,
    dividendYield: 0.0382,
    dividendPerShare: 2.87,
    returns: { ytd: 2.1, oneYear: 4.2, threeYear: -1.5, fiveYear: 1.2 },
    lastUpdated: new Date().toISOString(),
  },
  VXUS: {
    ticker: 'VXUS',
    name: 'Vanguard Total International Stock ETF',
    currentPrice: 104.62,
    beta: 1.05,
    dividendYield: 0.0291,
    dividendPerShare: 3.04,
    returns: { ytd: 8.2, oneYear: 12.1, threeYear: 2.5, fiveYear: 5.8 },
    lastUpdated: new Date().toISOString(),
  },
  SCHD: {
    ticker: 'SCHD',
    name: 'Schwab US Dividend Equity ETF',
    currentPrice: 78.45,
    beta: 0.85,
    dividendYield: 0.035,
    dividendPerShare: 2.75,
    returns: { ytd: 5.2, oneYear: 8.1, threeYear: 6.2, fiveYear: 10.5 },
    lastUpdated: new Date().toISOString(),
  },
};

/**
 * Simulate API call to get market data
 */
export async function fetchMarketData(ticker: string): Promise<MarketData | null> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 200));

  const upperTicker = ticker.toUpperCase();
  return MOCK_DATA[upperTicker] ?? null;
}

/**
 * Validate if ticker exists
 */
export async function validateTicker(ticker: string): Promise<boolean> {
  const data = await fetchMarketData(ticker);
  return data !== null;
}

/**
 * Get all market data for multiple tickers
 */
export async function fetchAllMarketData(
  tickers: string[]
): Promise<Map<string, MarketData>> {
  const results = new Map<string, MarketData>();

  for (const ticker of tickers) {
    const data = await fetchMarketData(ticker);
    if (data) {
      results.set(ticker.toUpperCase(), data);
    }
  }

  return results;
}
