import { usePortfolio } from '../contexts/PortfolioContext';
import { MetricCards } from './MetricCards';
import { HoldingsTable } from './HoldingsTable';
import { AddHoldingForm } from './AddHoldingForm';
import { AllocationChart } from './AllocationChart';
import { formatDate } from '../utils/formatters';

export function Dashboard() {
  const { portfolio, holdings, metrics, isLoading, refreshData, addHolding, removeHolding } =
    usePortfolio();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Retirement Portfolio Tracker
            </h1>
            <div className="flex items-center gap-4">
              {portfolio.lastRefreshed && (
                <span className="text-sm text-gray-500">
                  Last updated: {formatDate(portfolio.lastRefreshed)}
                </span>
              )}
              <button
                onClick={refreshData}
                disabled={isLoading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {isLoading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Metric Cards */}
        <MetricCards metrics={metrics} />

        {/* Add Holding Form */}
        <AddHoldingForm onAdd={addHolding} />

        {/* Charts and Table */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Allocation Chart */}
          <div className="lg:col-span-1">
            <AllocationChart holdings={holdings} />
          </div>

          {/* Holdings Table */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Holdings</h3>
            <HoldingsTable holdings={holdings} onRemove={removeHolding} />
          </div>
        </div>
      </main>
    </div>
  );
}
