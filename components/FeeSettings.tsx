"use client";

import { parseNumber, formatCurrency } from "@/lib/utils";

interface FeeSettingsProps {
  shippingCost: number;
  serviceFee: number;
  taxPercentage?: number;
  onShippingCostChange: (value: number) => void;
  onServiceFeeChange: (value: number) => void;
  onTaxPercentageChange?: (value: number) => void;
}

export function FeeSettings({
  shippingCost,
  serviceFee,
  taxPercentage = 0,
  onShippingCostChange,
  onServiceFeeChange,
  onTaxPercentageChange,
}: FeeSettingsProps) {
  const totalFixedFees = shippingCost + serviceFee;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Additional Fees</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Shipping Cost */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Shipping Cost
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-500 dark:text-gray-400">Rp</span>
            <input
              type="number"
              min="0"
              step="1000"
              value={shippingCost}
              onChange={(e) =>
                onShippingCostChange(parseNumber(e.target.value, 0))
              }
              className="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {formatCurrency(shippingCost, false)}
          </p>
        </div>

        {/* Service Fee */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Service Fee
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-500 dark:text-gray-400">Rp</span>
            <input
              type="number"
              min="0"
              step="1000"
              value={serviceFee}
              onChange={(e) =>
                onServiceFeeChange(parseNumber(e.target.value, 0))
              }
              className="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {formatCurrency(serviceFee, false)}
          </p>
        </div>

        {/* Tax Percentage (Optional) */}
        {onTaxPercentageChange && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tax (%) - Optional
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={taxPercentage}
                onChange={(e) =>
                  onTaxPercentageChange(parseNumber(e.target.value, 0))
                }
                className="w-full px-3 py-2 pr-8 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
              />
              <span className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-400">%</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {taxPercentage}%
            </p>
          </div>
        )}
      </div>

      {/* Total fees indicator */}
      {totalFixedFees > 0 && (
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-semibold">Total Fixed Fees:</span>{" "}
            {formatCurrency(totalFixedFees, false)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Shipping ({formatCurrency(shippingCost, false)}) + Service Fee (
            {formatCurrency(serviceFee, false)})
          </p>
        </div>
      )}
    </div>
  );
}
