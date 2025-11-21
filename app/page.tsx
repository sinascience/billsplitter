"use client";

import { useEffect, useState } from "react";
import { getAllSessions, deleteSession as deleteSessionFromStorage, duplicateSession } from "@/lib/storage";
import type { BillSession } from "@/lib/types";
import { SessionList } from "@/components/SessionList";
import { EmptyState } from "@/components/EmptyState";
import { useRouter } from "next/navigation";

export default function Home() {
  const [sessions, setSessions] = useState<BillSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = () => {
    const loadedSessions = getAllSessions();
    setSessions(loadedSessions);
    setIsLoading(false);
  };

  const handleDelete = (id: string) => {
    deleteSessionFromStorage(id);
    loadSessions();
  };

  const handleDuplicate = (id: string) => {
    const duplicated = duplicateSession(id);
    loadSessions();
    router.push(`/session/${duplicated.id}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-3rem)]">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Sessions</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage your bill splitting sessions
        </p>
      </div>

      {sessions.length === 0 ? (
        <EmptyState />
      ) : (
        <SessionList
          sessions={sessions}
          onDelete={handleDelete}
          onDuplicate={handleDuplicate}
        />
      )}
    </div>
  );
}
