"use client";

import type { BillCalculation } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface CalculationSummaryProps {
  calculation: BillCalculation;
}

export function CalculationSummary({ calculation }: CalculationSummaryProps) {
  const { summary } = calculation;
  const isValid = Math.abs(summary.grandTotal - summary.merchantBill) < 0.01;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Summary</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left column */}
        <div className="space-y-3">
          <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-gray-600 dark:text-gray-400">Total Item Price:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {formatCurrency(summary.totalItemPrice, false)}
            </span>
          </div>

          <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-gray-600 dark:text-gray-400">Theoretical Discount:</span>
            <span className="font-semibold text-gray-500 dark:text-gray-400">
              -{formatCurrency(summary.totalTheoreticalDiscount, false)}
            </span>
          </div>

          <div className="flex justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <span className="text-gray-600 dark:text-gray-400">Actual Discount:</span>
            <span className="font-semibold text-green-600 dark:text-green-400">
              -{formatCurrency(summary.totalActualDiscount, false)}
            </span>
          </div>

          {summary.excess > 0 && (
            <div className="flex justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <span className="text-gray-600 dark:text-gray-400">Excess (Redistributed):</span>
              <span className="font-semibold text-orange-600 dark:text-orange-400">
                {formatCurrency(summary.excess, false)}
              </span>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-3">
          <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-gray-600 dark:text-gray-400">Total Shared Fees:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {formatCurrency(summary.totalSharedFees, false)}
            </span>
          </div>

          <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-gray-600 dark:text-gray-400">Fee Per Person:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {formatCurrency(summary.feePerPerson, false)}
            </span>
          </div>

          <div className="flex justify-between p-3 bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
            <span className="text-gray-700 dark:text-gray-300 font-semibold">Grand Total:</span>
            <span className="font-bold text-blue-600 dark:text-blue-400 text-lg">
              {formatCurrency(summary.grandTotal, false)}
            </span>
          </div>
        </div>
      </div>

      {/* Verification */}
      <div
        className={`p-4 rounded-lg border-2 flex items-center gap-3 ${
          isValid
            ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
            : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
        }`}
      >
        {isValid ? (
          <CheckCircle2 className="text-green-600 dark:text-green-400" size={24} />
        ) : (
          <AlertCircle className="text-red-600 dark:text-red-400" size={24} />
        )}
        <div className="flex-1">
          <p className={`font-semibold ${isValid ? "text-green-800 dark:text-green-300" : "text-red-800 dark:text-red-300"}`}>
            {isValid ? "✓ Calculation Verified" : "✗ Calculation Error"}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Merchant Bill: {formatCurrency(summary.merchantBill, false)}
            {!isValid && (
              <span className="text-red-600 dark:text-red-400 ml-2">
                (Difference: {formatCurrency(Math.abs(summary.grandTotal - summary.merchantBill), false)})
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
