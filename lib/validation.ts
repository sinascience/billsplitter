import type { BillSession, Participant } from "./types";

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

/**
 * Validate a participant's data
 */
export function validateParticipant(participant: Participant): ValidationResult {
  const errors: ValidationError[] = [];

  if (!participant.name || participant.name.trim() === "") {
    errors.push({
      field: "name",
      message: "Participant name is required",
    });
  }

  if (participant.itemPrice < 0) {
    errors.push({
      field: "itemPrice",
      message: "Item price cannot be negative",
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate a bill session
 */
export function validateBillSession(session: BillSession): ValidationResult {
  const errors: ValidationError[] = [];

  if (!session.name || session.name.trim() === "") {
    errors.push({
      field: "name",
      message: "Session name is required",
    });
  }

  if (session.participants.length === 0) {
    errors.push({
      field: "participants",
      message: "At least one participant is required",
    });
  }

  const activeParticipants = session.participants.filter((p) => p.isActive);
  if (activeParticipants.length === 0) {
    errors.push({
      field: "participants",
      message: "At least one active participant is required",
    });
  }

  if (session.discountPercentage < 0 || session.discountPercentage > 100) {
    errors.push({
      field: "discountPercentage",
      message: "Discount percentage must be between 0 and 100",
    });
  }

  if (session.maxDiscountCap < 0) {
    errors.push({
      field: "maxDiscountCap",
      message: "Maximum discount cap cannot be negative",
    });
  }

  if (session.shippingCost < 0) {
    errors.push({
      field: "shippingCost",
      message: "Shipping cost cannot be negative",
    });
  }

  if (session.serviceFee < 0) {
    errors.push({
      field: "serviceFee",
      message: "Service fee cannot be negative",
    });
  }

  if (session.taxPercentage !== undefined && (session.taxPercentage < 0 || session.taxPercentage > 100)) {
    errors.push({
      field: "taxPercentage",
      message: "Tax percentage must be between 0 and 100",
    });
  }

  // Validate each participant
  session.participants.forEach((participant, index) => {
    const participantValidation = validateParticipant(participant);
    if (!participantValidation.isValid) {
      participantValidation.errors.forEach((error) => {
        errors.push({
          field: `participants[${index}].${error.field}`,
          message: `Participant ${index + 1}: ${error.message}`,
        });
      });
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Get user-friendly error messages from validation result
 */
export function getErrorMessages(validation: ValidationResult): string[] {
  return validation.errors.map((error) => error.message);
}
