"use client";

import { parseNumber, formatCurrency } from "@/lib/utils";

interface DiscountSettingsProps {
  discountPercentage: number;
  maxDiscountCap: number;
  onDiscountPercentageChange: (value: number) => void;
  onMaxDiscountCapChange: (value: number) => void;
}

export function DiscountSettings({
  discountPercentage,
  maxDiscountCap,
  onDiscountPercentageChange,
  onMaxDiscountCapChange,
}: DiscountSettingsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Discount Settings</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Discount Percentage */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Discount Percentage
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={discountPercentage}
              onChange={(e) =>
                onDiscountPercentageChange(parseNumber(e.target.value, 0))
              }
              className="w-full px-3 py-2 pr-8 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
            <span className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-400">%</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            The discount percentage offered (0-100%)
          </p>
        </div>

        {/* Maximum Discount Cap */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Maximum Discount Cap
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-500 dark:text-gray-400">Rp</span>
            <input
              type="number"
              min="0"
              step="1000"
              value={maxDiscountCap}
              onChange={(e) =>
                onMaxDiscountCapChange(parseNumber(e.target.value, 0))
              }
              className="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Maximum total discount allowed
          </p>
        </div>
      </div>

      {/* Visual indicator */}
      {discountPercentage > 0 && (
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-semibold">Discount:</span> {discountPercentage}% off
            {maxDiscountCap > 0 && (
              <>
                {" "}
                (capped at {formatCurrency(maxDiscountCap, false)})
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
