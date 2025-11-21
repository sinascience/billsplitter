/**
 * Core type definitions for the Bill Splitter application
 */

export interface Participant {
  id: string;
  name: string;
  itemPrice: number;
  isActive: boolean;
}

export interface BillSession {
  id: string;
  name: string;
  participants: Participant[];
  discountPercentage: number;
  maxDiscountCap: number;
  shippingCost: number;
  serviceFee: number;
  currency: string; // Default: 'IDR'
  taxPercentage?: number; // Optional tax separate from service fee
  notes?: string; // Optional notes for the session
  createdAt: string;
  updatedAt: string;
}

export interface CalculationResult {
  participantId: string;
  name: string;
  itemPrice: number;
  theoreticalDiscount: number;
  actualDiscount: number;
  sharedFee: number;
  finalBill: number;
}

export interface CalculationSummary {
  totalItemPrice: number;
  totalTheoreticalDiscount: number;
  totalActualDiscount: number;
  excess: number;
  totalSharedFees: number;
  feePerPerson: number;
  grandTotal: number;
  merchantBill: number;
}

export interface BillCalculation {
  results: CalculationResult[];
  summary: CalculationSummary;
}

export interface StorageData {
  version: number;
  sessions: BillSession[];
}
