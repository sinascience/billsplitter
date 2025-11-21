"use client";

import { useState } from "react";
import type { Participant } from "@/lib/types";
import { formatCurrency, parseNumber } from "@/lib/utils";
import { Trash2, Plus, ToggleLeft, ToggleRight } from "lucide-react";

interface ParticipantFormProps {
  participants: Participant[];
  onAdd: (name: string, itemPrice: number) => void;
  onUpdate: (id: string, updates: Partial<Participant>) => void;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

export function ParticipantForm({
  participants,
  onAdd,
  onUpdate,
  onRemove,
  onToggle,
}: ParticipantFormProps) {
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const handleAdd = () => {
    if (!newName.trim()) return;
    
    const price = parseNumber(newPrice, 0);
    onAdd(newName.trim(), price);
    setNewName("");
    setNewPrice("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Participants</h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {participants.filter((p) => p.isActive).length} active
        </span>
      </div>

      {/* Add new participant */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
        />
        <input
          type="number"
          placeholder="Price"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-32 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
        />
        <button
          onClick={handleAdd}
          disabled={!newName.trim()}
          className="px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm"
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      {/* Participant list */}
      <div className="space-y-2">
        {participants.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No participants yet. Add one above!
          </p>
        ) : (
          participants.map((participant) => (
            <div
              key={participant.id}
              className={`flex items-center gap-3 p-3 border rounded-lg transition-all ${
                participant.isActive
                  ? "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                  : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 opacity-60"
              }`}
            >
              <button
                onClick={() => onToggle(participant.id)}
                className="text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                title={participant.isActive ? "Deactivate" : "Activate"}
              >
                {participant.isActive ? (
                  <ToggleRight size={24} className="text-blue-500 dark:text-blue-400" />
                ) : (
                  <ToggleLeft size={24} />
                )}
              </button>

              <input
                type="text"
                value={participant.name}
                onChange={(e) =>
                  onUpdate(participant.id, { name: e.target.value })
                }
                className="flex-1 px-2 py-1 border-0 bg-transparent text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 rounded"
              />

              <input
                type="number"
                value={participant.itemPrice}
                onChange={(e) =>
                  onUpdate(participant.id, {
                    itemPrice: parseNumber(e.target.value, 0),
                  })
                }
                className="w-32 px-2 py-1 text-right border-0 bg-transparent text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 rounded"
              />

              <span className="text-sm text-gray-500 dark:text-gray-400 w-28 text-right">
                {formatCurrency(participant.itemPrice, false)}
              </span>

              <button
                onClick={() => onRemove(participant.id)}
                className="text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                title="Remove participant"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
