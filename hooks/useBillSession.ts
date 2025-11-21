"use client";

import { useState, useEffect, useCallback } from "react";
import type { BillSession, Participant, BillCalculation } from "@/lib/types";
import { calculateBillSplit } from "@/lib/calculations";
import { saveSession, getSession, deleteSession as deleteSessionFromStorage } from "@/lib/storage";
import { generateId } from "@/lib/utils";

/**
 * Custom hook for managing bill session state
 */
export function useBillSession(sessionId?: string) {
  const [session, setSession] = useState<BillSession | null>(null);
  const [calculation, setCalculation] = useState<BillCalculation | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session from storage
  useEffect(() => {
    const loadSession = async () => {
      if (sessionId) {
        // Small delay to ensure localStorage is ready
        const loadedSession = getSession(sessionId);
        setSession(loadedSession);
      }
      setIsLoading(false);
    };
    
    loadSession();
  }, [sessionId]);

  // Recalculate whenever session changes
  useEffect(() => {
    if (session) {
      const calc = calculateBillSplit(session);
      setCalculation(calc);
    }
  }, [session]);

  // Create a new session
  const createSession = useCallback((name: string) => {
    const now = new Date().toISOString();
    const newSession: BillSession = {
      id: generateId(),
      name,
      participants: [],
      discountPercentage: 0,
      maxDiscountCap: 0,
      shippingCost: 0,
      serviceFee: 0,
      currency: "IDR",
      createdAt: now,
      updatedAt: now,
    };
    setSession(newSession);
    return newSession;
  }, []);

  // Update session
  const updateSession = useCallback((updates: Partial<BillSession>) => {
    if (!session) return;

    const updated: BillSession = {
      ...session,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    setSession(updated);
  }, [session]);

  // Save session to storage
  const save = useCallback(() => {
    if (!session) return;
    saveSession(session);
  }, [session]);

  // Delete session
  const deleteSession = useCallback(() => {
    if (!session) return;
    deleteSessionFromStorage(session.id);
    setSession(null);
  }, [session]);

  // Add participant
  const addParticipant = useCallback((name: string, itemPrice: number) => {
    if (!session) return;

    const newParticipant: Participant = {
      id: generateId(),
      name,
      itemPrice,
      isActive: true,
    };

    updateSession({
      participants: [...session.participants, newParticipant],
    });
  }, [session, updateSession]);

  // Update participant
  const updateParticipant = useCallback((id: string, updates: Partial<Participant>) => {
    if (!session) return;

    const updatedParticipants = session.participants.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );

    updateSession({ participants: updatedParticipants });
  }, [session, updateSession]);

  // Remove participant
  const removeParticipant = useCallback((id: string) => {
    if (!session) return;

    const filtered = session.participants.filter((p) => p.id !== id);
    updateSession({ participants: filtered });
  }, [session, updateSession]);

  // Toggle participant active status
  const toggleParticipant = useCallback((id: string) => {
    if (!session) return;

    const updatedParticipants = session.participants.map((p) =>
      p.id === id ? { ...p, isActive: !p.isActive } : p
    );

    updateSession({ participants: updatedParticipants });
  }, [session, updateSession]);

  return {
    session,
    calculation,
    isLoading,
    createSession,
    updateSession,
    save,
    deleteSession,
    addParticipant,
    updateParticipant,
    removeParticipant,
    toggleParticipant,
  };
}
