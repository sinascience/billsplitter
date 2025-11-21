"use client";

import { useState } from "react";
import type { BillSession } from "@/lib/types";
import { SessionCard } from "./SessionCard";
import { Search } from "lucide-react";

interface SessionListProps {
  sessions: BillSession[];
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export function SessionList({ sessions, onDelete, onDuplicate }: SessionListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSessions = sessions.filter((session) =>
    session.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedSessions = [...filteredSessions].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  return (
    <div className="space-y-4">
      {sessions.length > 0 && (
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search sessions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {sortedSessions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {searchQuery ? "No sessions found" : "No sessions yet"}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onDelete={onDelete}
              onDuplicate={onDuplicate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
