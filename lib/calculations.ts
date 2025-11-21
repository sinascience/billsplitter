import type { BillSession, BillCalculation, CalculationResult, CalculationSummary } from "./types";

/**
 * Calculate bill split with discount cap logic
 * 
 * Algorithm:
 * 1. Calculate theoretical discount for each active participant
 * 2. Sum theoretical discounts and compare with max discount cap
 * 3. If total exceeds cap, calculate excess and distribute proportionally
 * 4. Calculate shared fees (shipping + service + tax) and distribute proportionally
 * 5. Calculate final bill for each participant
 */
export function calculateBillSplit(session: BillSession): BillCalculation {
  const activeParticipants = session.participants.filter((p) => p.isActive);
  
  if (activeParticipants.length === 0) {
    return {
      results: [],
      summary: {
        totalItemPrice: 0,
        totalTheoreticalDiscount: 0,
        totalActualDiscount: 0,
        excess: 0,
        totalSharedFees: 0,
        feePerPerson: 0,
        grandTotal: 0,
        merchantBill: 0,
      },
    };
  }

  // Step 1: Calculate total item price for active participants
  const totalItemPrice = activeParticipants.reduce((sum, p) => sum + p.itemPrice, 0);

  // Step 2: Calculate theoretical discount for each participant
  const theoreticalDiscounts = activeParticipants.map((p) => ({
    participantId: p.id,
    amount: p.itemPrice * (session.discountPercentage / 100),
  }));

  const totalTheoreticalDiscount = theoreticalDiscounts.reduce((sum, d) => sum + d.amount, 0);

  // Step 3: Calculate actual discount and excess
  let totalActualDiscount: number;
  let excess: number;

  if (totalTheoreticalDiscount > session.maxDiscountCap) {
    totalActualDiscount = session.maxDiscountCap;
    excess = totalTheoreticalDiscount - session.maxDiscountCap;
  } else {
    totalActualDiscount = totalTheoreticalDiscount;
    excess = 0;
  }

  // Step 4: Calculate shared fees (shipping + service fee + tax)
  let totalSharedFees = session.shippingCost + session.serviceFee;
  
  // Add tax if specified (tax is calculated on the subtotal after discount)
  if (session.taxPercentage && session.taxPercentage > 0) {
    const subtotalAfterDiscount = totalItemPrice - totalActualDiscount;
    const taxAmount = subtotalAfterDiscount * (session.taxPercentage / 100);
    totalSharedFees += taxAmount;
  }

  const feePerPerson = totalSharedFees / activeParticipants.length;

  // Step 5: Calculate individual results
  const results: CalculationResult[] = activeParticipants.map((participant) => {
    const theoreticalDiscount = participant.itemPrice * (session.discountPercentage / 100);
    
    // Calculate actual discount (proportional reduction if excess exists)
    let actualDiscount: number;
    if (excess > 0) {
      // Reduce discount proportionally based on theoretical discount
      const proportion = theoreticalDiscount / totalTheoreticalDiscount;
      const excessShare = excess * proportion;
      actualDiscount = theoreticalDiscount - excessShare;
    } else {
      actualDiscount = theoreticalDiscount;
    }

    // Calculate final bill
    const priceAfterDiscount = participant.itemPrice - actualDiscount;
    const finalBill = priceAfterDiscount + feePerPerson;

    return {
      participantId: participant.id,
      name: participant.name,
      itemPrice: participant.itemPrice,
      theoreticalDiscount,
      actualDiscount,
      sharedFee: feePerPerson,
      finalBill,
    };
  });

  // Step 6: Calculate summary
  const grandTotal = results.reduce((sum, r) => sum + r.finalBill, 0);
  const merchantBill = totalItemPrice - totalActualDiscount + totalSharedFees;

  const summary: CalculationSummary = {
    totalItemPrice,
    totalTheoreticalDiscount,
    totalActualDiscount,
    excess,
    totalSharedFees,
    feePerPerson,
    grandTotal,
    merchantBill,
  };

  return {
    results,
    summary,
  };
}

/**
 * Get calculation result for a specific participant
 */
export function getParticipantResult(
  calculation: BillCalculation,
  participantId: string
): CalculationResult | undefined {
  return calculation.results.find((r) => r.participantId === participantId);
}

/**
 * Verify that the calculation is correct (grand total matches merchant bill)
 */
export function verifyCalculation(calculation: BillCalculation): boolean {
  // Allow for small floating point errors (within 0.01)
  const difference = Math.abs(calculation.summary.grandTotal - calculation.summary.merchantBill);
  return difference < 0.01;
}
