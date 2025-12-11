import type { PortfolioMetrics } from '../types';
import { formatCurrency, formatPercent, formatBeta } from '../utils/formatters';

interface MetricCardsProps {
  metrics: PortfolioMetrics;
}

export function MetricCards({ metrics }: MetricCardsProps) {
  const beta = formatBeta(metrics.weightedBeta);
  const gainColor = metrics.totalGain >= 0 ? 'text-green-600' : 'text-red-600';

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {/* Total Value */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-sm font-medium text-gray-500">Total Value</h3>
        <p className="text-2xl font-bold text-gray-900">
          {formatCurrency(metrics.totalValue)}
        </p>
      </div>

      {/* Gain/Loss */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-sm font-medium text-gray-500">Gain/Loss</h3>
        <p className={`text-2xl font-bold ${gainColor}`}>
          {metrics.totalGain >= 0 ? '+' : ''}
          {formatCurrency(metrics.totalGain)}
        </p>
        <p className={`text-sm ${gainColor}`}>
          {formatPercent(metrics.totalGainPercent)}
        </p>
      </div>

      {/* Portfolio Beta */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-sm font-medium text-gray-500">Portfolio Beta</h3>
        <p className={`text-2xl font-bold ${beta.colorClass}`}>{beta.text}</p>
        <p className="text-sm text-gray-500 capitalize">{beta.level}</p>
      </div>

      {/* Dividend Income */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-sm font-medium text-gray-500">Annual Dividends</h3>
        <p className="text-2xl font-bold text-blue-600">
          {formatCurrency(metrics.totalDividendIncome)}
        </p>
        <p className="text-sm text-gray-500">
          {metrics.weightedDividendYield.toFixed(2)}% yield
        </p>
      </div>
    </div>
  );
}
