import { useState } from 'react';
import { isValidTicker, isValidShares, isValidPrice } from '../services/calculations';

interface AddHoldingFormProps {
  onAdd: (ticker: string, shares: number, purchasePrice: number) => void;
}

export function AddHoldingForm({ onAdd }: AddHoldingFormProps) {
  const [ticker, setTicker] = useState('');
  const [shares, setShares] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate ticker
    if (!ticker.trim()) {
      setError('Please enter a ticker symbol');
      return;
    }
    if (!isValidTicker(ticker)) {
      setError('Ticker must be 1-5 letters (e.g., VTI, VOO)');
      return;
    }

    // Validate shares
    const sharesNum = parseFloat(shares);
    if (!isValidShares(sharesNum)) {
      setError('Shares must be a positive number (max 1,000,000)');
      return;
    }

    // Validate price
    const priceNum = parseFloat(price);
    if (!isValidPrice(priceNum)) {
      setError('Price must be a positive number (max $100,000)');
      return;
    }

    // Add holding
    onAdd(ticker.toUpperCase(), sharesNum, priceNum);

    // Reset form
    setTicker('');
    setShares('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4 mb-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Add ETF</h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ticker
          </label>
          <input
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            placeholder="VTI"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Shares
          </label>
          <input
            type="number"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            placeholder="100"
            min="0"
            step="any"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Purchase Price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="250.00"
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Add ETF
          </button>
        </div>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </form>
  );
}
