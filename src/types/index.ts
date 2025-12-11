// Core domain types for Retirement Portfolio Tracker

export interface Holding {
  id: string;
  ticker: string;
  shares: number;
  purchasePrice: number;
  dateAdded: string;
}

export interface MarketData {
  ticker: string;
  name: string;
  currentPrice: number;
  beta: number;
  dividendYield: number;
  dividendPerShare: number;
  returns: {
    ytd: number;
    oneYear: number;
    threeYear: number;
    fiveYear: number;
  };
  lastUpdated: string;
}

export interface Portfolio {
  holdings: Holding[];
  lastRefreshed: string | null;
}

export interface PortfolioMetrics {
  totalValue: number;
  totalCost: number;
  totalGain: number;
  totalGainPercent: number;
  weightedBeta: number;
  totalDividendIncome: number;
  weightedDividendYield: number;
}

export interface HoldingWithMetrics extends Holding {
  marketData: MarketData | null;
  currentValue: number;
  gain: number;
  gainPercent: number;
  weight: number;
  annualDividend: number;
}

export interface PieChartData {
  name: string;
  value: number;
  percentage: number;
}
