import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { HoldingWithMetrics } from '../types';
import { formatCurrency } from '../utils/formatters';

interface AllocationChartProps {
  holdings: HoldingWithMetrics[];
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export function AllocationChart({ holdings }: AllocationChartProps) {
  if (holdings.length === 0) {
    return null;
  }

  const data = holdings.map((h, index) => ({
    name: h.ticker,
    value: h.currentValue,
    percentage: h.weight * 100,
    color: COLORS[index % COLORS.length],
  }));

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Portfolio Allocation</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={({ name, payload }) => `${name} ${(payload.percentage as number).toFixed(1)}%`}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
