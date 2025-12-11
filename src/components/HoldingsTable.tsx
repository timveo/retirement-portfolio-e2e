import type { HoldingWithMetrics } from '../types';
import { formatCurrency, formatPercent } from '../utils/formatters';

interface HoldingsTableProps {
  holdings: HoldingWithMetrics[];
  onRemove: (id: string) => void;
}

export function HoldingsTable({ holdings, onRemove }: HoldingsTableProps) {
  if (holdings.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">No holdings yet. Add your first ETF!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Ticker
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Shares
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Price
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Value
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Gain/Loss
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Beta
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Yield
            </th>
            <th className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {holdings.map((holding) => {
            const gainColor =
              holding.gain >= 0 ? 'text-green-600' : 'text-red-600';
            return (
              <tr key={holding.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">
                    {holding.ticker}
                  </div>
                  <div className="text-sm text-gray-500">
                    {holding.marketData?.name ?? 'Loading...'}
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-gray-900">
                  {holding.shares}
                </td>
                <td className="px-6 py-4 text-right text-gray-900">
                  {formatCurrency(
                    holding.marketData?.currentPrice ?? holding.purchasePrice
                  )}
                </td>
                <td className="px-6 py-4 text-right font-medium text-gray-900">
                  {formatCurrency(holding.currentValue)}
                </td>
                <td className={`px-6 py-4 text-right font-medium ${gainColor}`}>
                  {holding.gain >= 0 ? '+' : ''}
                  {formatCurrency(holding.gain)}
                  <div className="text-sm">
                    {formatPercent(holding.gainPercent)}
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-gray-900">
                  {holding.marketData?.beta?.toFixed(2) ?? '-'}
                </td>
                <td className="px-6 py-4 text-right text-gray-900">
                  {holding.marketData
                    ? `${(holding.marketData.dividendYield * 100).toFixed(2)}%`
                    : '-'}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => onRemove(holding.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
