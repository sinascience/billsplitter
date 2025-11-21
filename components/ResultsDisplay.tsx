"use client";

import type { BillCalculation } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface ResultsDisplayProps {
  calculation: BillCalculation;
}

export function ResultsDisplay({ calculation }: ResultsDisplayProps) {
  if (calculation.results.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <p>No active participants to calculate</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Individual Breakdown</h3>

      {/* Desktop table view */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700 border-b-2 border-gray-200 dark:border-gray-600">
              <th className="text-left p-3 font-semibold text-gray-900 dark:text-gray-100">Name</th>
              <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">Item Price</th>
              <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">Theoretical Discount</th>
              <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">Actual Discount</th>
              <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">Shared Fees</th>
              <th className="text-right p-3 font-semibold bg-blue-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100">Final Bill</th>
            </tr>
          </thead>
          <tbody>
            {calculation.results.map((result, index) => (
              <tr
                key={result.participantId}
                className={`border-b border-gray-200 dark:border-gray-700 ${
                  index % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50 dark:bg-gray-800/50"
                }`}
              >
                <td className="p-3 font-medium text-gray-900 dark:text-gray-100">{result.name}</td>
                <td className="p-3 text-right text-gray-700 dark:text-gray-300">
                  {formatCurrency(result.itemPrice, false)}
                </td>
                <td className="p-3 text-right text-gray-500 dark:text-gray-400">
                  -{formatCurrency(result.theoreticalDiscount, false)}
                </td>
                <td className="p-3 text-right text-green-600 dark:text-green-400">
                  -{formatCurrency(result.actualDiscount, false)}
                </td>
                <td className="p-3 text-right text-gray-700 dark:text-gray-300">
                  +{formatCurrency(result.sharedFee, false)}
                </td>
                <td className="p-3 text-right font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-transparent">
                  {formatCurrency(result.finalBill, false)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card view */}
      <div className="md:hidden space-y-3">
        {calculation.results.map((result) => (
          <div
            key={result.participantId}
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"
          >
            <div className="font-semibold text-lg mb-3 text-gray-900 dark:text-gray-100">{result.name}</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Item Price:</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {formatCurrency(result.itemPrice, false)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Theoretical Discount:</span>
                <span className="text-gray-500 dark:text-gray-400">
                  -{formatCurrency(result.theoreticalDiscount, false)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Actual Discount:</span>
                <span className="text-green-600 dark:text-green-400">
                  -{formatCurrency(result.actualDiscount, false)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Shared Fees:</span>
                <span className="text-gray-900 dark:text-gray-100">+{formatCurrency(result.sharedFee, false)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                <span className="font-semibold text-gray-900 dark:text-gray-100">Final Bill:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400 text-lg">
                  {formatCurrency(result.finalBill, false)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
