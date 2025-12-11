import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { Portfolio, Holding, MarketData, HoldingWithMetrics, PortfolioMetrics } from '../types';
import { loadPortfolio, savePortfolio, generateId } from '../services/storage';
import { fetchAllMarketData } from '../services/mockData';
import { enrichHolding, calculatePortfolioMetrics } from '../services/calculations';

interface PortfolioState {
  portfolio: Portfolio;
  marketData: Map<string, MarketData>;
  isLoading: boolean;
  error: string | null;
}

type PortfolioAction =
  | { type: 'SET_PORTFOLIO'; payload: Portfolio }
  | { type: 'ADD_HOLDING'; payload: Holding }
  | { type: 'REMOVE_HOLDING'; payload: string }
  | { type: 'SET_MARKET_DATA'; payload: Map<string, MarketData> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'REFRESH_COMPLETE' };

function portfolioReducer(state: PortfolioState, action: PortfolioAction): PortfolioState {
  switch (action.type) {
    case 'SET_PORTFOLIO':
      return { ...state, portfolio: action.payload };
    case 'ADD_HOLDING':
      return {
        ...state,
        portfolio: {
          ...state.portfolio,
          holdings: [...state.portfolio.holdings, action.payload],
        },
      };
    case 'REMOVE_HOLDING':
      return {
        ...state,
        portfolio: {
          ...state.portfolio,
          holdings: state.portfolio.holdings.filter((h) => h.id !== action.payload),
        },
      };
    case 'SET_MARKET_DATA':
      return { ...state, marketData: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'REFRESH_COMPLETE':
      return {
        ...state,
        portfolio: {
          ...state.portfolio,
          lastRefreshed: new Date().toISOString(),
        },
        isLoading: false,
      };
    default:
      return state;
  }
}

interface PortfolioContextValue {
  portfolio: Portfolio;
  holdings: HoldingWithMetrics[];
  metrics: PortfolioMetrics;
  isLoading: boolean;
  error: string | null;
  addHolding: (ticker: string, shares: number, purchasePrice: number) => void;
  removeHolding: (id: string) => void;
  refreshData: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(portfolioReducer, {
    portfolio: { holdings: [], lastRefreshed: null },
    marketData: new Map(),
    isLoading: false,
    error: null,
  });

  // Load portfolio on mount
  useEffect(() => {
    const saved = loadPortfolio();
    dispatch({ type: 'SET_PORTFOLIO', payload: saved });
  }, []);

  // Save portfolio on changes
  useEffect(() => {
    savePortfolio(state.portfolio);
  }, [state.portfolio]);

  // Fetch market data when holdings change
  useEffect(() => {
    const tickers = state.portfolio.holdings.map((h) => h.ticker);
    if (tickers.length > 0) {
      fetchAllMarketData(tickers).then((data) => {
        dispatch({ type: 'SET_MARKET_DATA', payload: data });
      });
    }
  }, [state.portfolio.holdings]);

  // Calculate enriched holdings and metrics
  const totalValue = state.portfolio.holdings.reduce((sum, h) => {
    const price = state.marketData.get(h.ticker)?.currentPrice ?? h.purchasePrice;
    return sum + h.shares * price;
  }, 0);

  const holdings: HoldingWithMetrics[] = state.portfolio.holdings.map((h) =>
    enrichHolding(h, state.marketData.get(h.ticker) ?? null, totalValue)
  );

  const metrics = calculatePortfolioMetrics(holdings);

  const addHolding = (ticker: string, shares: number, purchasePrice: number) => {
    const holding: Holding = {
      id: generateId(),
      ticker: ticker.toUpperCase(),
      shares,
      purchasePrice,
      dateAdded: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_HOLDING', payload: holding });
  };

  const removeHolding = (id: string) => {
    dispatch({ type: 'REMOVE_HOLDING', payload: id });
  };

  const refreshData = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const tickers = state.portfolio.holdings.map((h) => h.ticker);
      const data = await fetchAllMarketData(tickers);
      dispatch({ type: 'SET_MARKET_DATA', payload: data });
      dispatch({ type: 'REFRESH_COMPLETE' });
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to refresh data' });
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolio: state.portfolio,
        holdings,
        metrics,
        isLoading: state.isLoading,
        error: state.error,
        addHolding,
        removeHolding,
        refreshData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return context;
}
