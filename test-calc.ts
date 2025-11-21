/**
 * Quick test file to verify calculation logic
 * Run with: bun run test-calc.ts
 */

import { calculateBillSplit } from "./lib/calculations";
import type { BillSession } from "./lib/types";
import { formatCurrency } from "./lib/utils";

// Example scenario from spec: 2 people, 50k each, 50% discount, 20k cap
const testSession: BillSession = {
  id: "test-1",
  name: "Test Session",
  participants: [
    {
      id: "p1",
      name: "Person A",
      itemPrice: 50000,
      isActive: true,
    },
    {
      id: "p2",
      name: "Person B",
      itemPrice: 50000,
      isActive: true,
    },
  ],
  discountPercentage: 50,
  maxDiscountCap: 20000,
  shippingCost: 0,
  serviceFee: 0,
  currency: "IDR",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

console.log("=== Bill Splitter Calculation Test ===\n");
console.log("Scenario:");
console.log("- 2 people, 50k each");
console.log("- 50% discount");
console.log("- 20k discount cap");
console.log("- No shipping/service fees\n");

const result = calculateBillSplit(testSession);

console.log("Expected Results:");
console.log("- Total item price: Rp 100,000");
console.log("- Theoretical discount: Rp 50,000 (50%)");
console.log("- Actual discount: Rp 20,000 (capped)");
console.log("- Excess: Rp 30,000");
console.log("- Each person pays: Rp 40,000\n");

console.log("Actual Results:");
console.log(`- Total item price: ${formatCurrency(result.summary.totalItemPrice, false)}`);
console.log(`- Theoretical discount: ${formatCurrency(result.summary.totalTheoreticalDiscount, false)}`);
console.log(`- Actual discount: ${formatCurrency(result.summary.totalActualDiscount, false)}`);
console.log(`- Excess: ${formatCurrency(result.summary.excess, false)}`);
console.log(`- Grand total: ${formatCurrency(result.summary.grandTotal, false)}`);
console.log(`- Merchant bill: ${formatCurrency(result.summary.merchantBill, false)}\n`);

console.log("Per Person Breakdown:");
result.results.forEach((r) => {
  console.log(`\n${r.name}:`);
  console.log(`  Item price: ${formatCurrency(r.itemPrice, false)}`);
  console.log(`  Theoretical discount: ${formatCurrency(r.theoreticalDiscount, false)}`);
  console.log(`  Actual discount: ${formatCurrency(r.actualDiscount, false)}`);
  console.log(`  Shared fees: ${formatCurrency(r.sharedFee, false)}`);
  console.log(`  Final bill: ${formatCurrency(r.finalBill, false)}`);
});

console.log("\n=== Verification ===");
const isValid = Math.abs(result.summary.grandTotal - result.summary.merchantBill) < 0.01;
console.log(`Totals match: ${isValid ? "✓ PASS" : "✗ FAIL"}`);

// Test with fees
console.log("\n\n=== Test with Fees ===");
const testWithFees: BillSession = {
  ...testSession,
  shippingCost: 10000,
  serviceFee: 5000,
};

const resultWithFees = calculateBillSplit(testWithFees);
console.log(`Total shared fees: ${formatCurrency(resultWithFees.summary.totalSharedFees, false)}`);
console.log(`Fee per person: ${formatCurrency(resultWithFees.summary.feePerPerson, false)}`);
console.log(`Grand total: ${formatCurrency(resultWithFees.summary.grandTotal, false)}`);
console.log(`Each person pays: ${formatCurrency(resultWithFees.results[0].finalBill, false)}`);
