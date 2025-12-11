// Utility functions for formatting display values

/**
 * Format number as currency (USD)
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format number as percentage
 */
export function formatPercent(value: number, decimals = 2): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Format gain/loss with color class
 */
export function formatGainLoss(value: number): {
  text: string;
  colorClass: string;
} {
  const text = formatCurrency(Math.abs(value));
  const prefix = value >= 0 ? '+' : '-';
  const colorClass = value >= 0 ? 'text-green-600' : 'text-red-600';
  return { text: `${prefix}${text}`, colorClass };
}

/**
 * Format beta value with risk level
 */
export function formatBeta(beta: number): {
  text: string;
  level: 'conservative' | 'moderate' | 'aggressive';
  colorClass: string;
} {
  const text = beta.toFixed(2);
  if (beta < 1.0) {
    return { text, level: 'conservative', colorClass: 'text-green-600' };
  } else if (beta <= 1.3) {
    return { text, level: 'moderate', colorClass: 'text-yellow-600' };
  } else {
    return { text, level: 'aggressive', colorClass: 'text-red-600' };
  }
}

/**
 * Format date for display
 */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format large numbers with abbreviations (K, M)
 */
export function formatCompact(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`;
  }
  return formatCurrency(value);
}
