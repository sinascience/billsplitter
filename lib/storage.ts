import type { BillSession, StorageData } from "./types";

const STORAGE_KEY = "billsplitter_sessions";
const STORAGE_VERSION = 1;

/**
 * Get all sessions from localStorage
 */
export function getAllSessions(): BillSession[] {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];

    const parsed: StorageData = JSON.parse(data);
    
    // Handle version migration if needed
    if (parsed.version !== STORAGE_VERSION) {
      return migrateStorage(parsed);
    }

    return parsed.sessions || [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
}

/**
 * Get a single session by ID
 */
export function getSession(id: string): BillSession | null {
  const sessions = getAllSessions();
  return sessions.find((s) => s.id === id) || null;
}

/**
 * Save a new session or update existing one
 */
export function saveSession(session: BillSession): void {
  if (typeof window === "undefined") return;

  try {
    const sessions = getAllSessions();
    const existingIndex = sessions.findIndex((s) => s.id === session.id);

    if (existingIndex >= 0) {
      // Update existing session
      sessions[existingIndex] = {
        ...session,
        updatedAt: new Date().toISOString(),
      };
    } else {
      // Add new session
      sessions.push(session);
    }

    const data: StorageData = {
      version: STORAGE_VERSION,
      sessions,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
    throw new Error("Failed to save session");
  }
}

/**
 * Update an existing session
 */
export function updateSession(id: string, updates: Partial<BillSession>): void {
  const session = getSession(id);
  if (!session) {
    throw new Error(`Session with id ${id} not found`);
  }

  const updatedSession: BillSession = {
    ...session,
    ...updates,
    id, // Ensure ID doesn't change
    updatedAt: new Date().toISOString(),
  };

  saveSession(updatedSession);
}

/**
 * Delete a session
 */
export function deleteSession(id: string): void {
  if (typeof window === "undefined") return;

  try {
    const sessions = getAllSessions();
    const filtered = sessions.filter((s) => s.id !== id);

    const data: StorageData = {
      version: STORAGE_VERSION,
      sessions: filtered,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error deleting from localStorage:", error);
    throw new Error("Failed to delete session");
  }
}

/**
 * Duplicate a session with a new ID
 */
export function duplicateSession(id: string, newName?: string): BillSession {
  const session = getSession(id);
  if (!session) {
    throw new Error(`Session with id ${id} not found`);
  }

  const { v4: uuidv4 } = require("uuid");
  const now = new Date().toISOString();

  const duplicated: BillSession = {
    ...session,
    id: uuidv4(),
    name: newName || `${session.name} (Copy)`,
    createdAt: now,
    updatedAt: now,
  };

  saveSession(duplicated);
  return duplicated;
}

/**
 * Clear all sessions (use with caution)
 */
export function clearAllSessions(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing localStorage:", error);
  }
}

/**
 * Migrate storage data from old version to new version
 */
function migrateStorage(oldData: StorageData): BillSession[] {
  // Currently no migration needed, but this is where we'd handle it
  console.warn("Storage version mismatch, returning empty array");
  return [];
}

/**
 * Export sessions as JSON string
 */
export function exportSessions(): string {
  const sessions = getAllSessions();
  return JSON.stringify(sessions, null, 2);
}

/**
 * Import sessions from JSON string
 */
export function importSessions(jsonString: string): void {
  try {
    const sessions: BillSession[] = JSON.parse(jsonString);
    
    // Validate that it's an array
    if (!Array.isArray(sessions)) {
      throw new Error("Invalid format: expected array of sessions");
    }

    // Save all sessions
    sessions.forEach((session) => saveSession(session));
  } catch (error) {
    console.error("Error importing sessions:", error);
    throw new Error("Failed to import sessions");
  }
}
