"use client";

import Link from "next/link";
import type { BillSession } from "@/lib/types";
import { formatRelativeDate, formatCurrency } from "@/lib/utils";
import { calculateBillSplit } from "@/lib/calculations";
import { Edit, Trash2, Copy, Users } from "lucide-react";

interface SessionCardProps {
  session: BillSession;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export function SessionCard({ session, onDelete, onDuplicate }: SessionCardProps) {
  const calculation = calculateBillSplit(session);
  const activeParticipants = session.participants.filter((p) => p.isActive);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md dark:hover:shadow-xl transition-shadow bg-white dark:bg-gray-800">
      <Link href={`/session/${session.id}`}>
        <div className="cursor-pointer">
          <h3 className="text-lg font-semibold mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-gray-900 dark:text-gray-100">
            {session.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            {formatRelativeDate(session.updatedAt)}
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
            <div className="flex items-center gap-1">
              <Users size={16} />
              <span>{activeParticipants.length} participants</span>
            </div>
            <div className="font-semibold text-blue-600 dark:text-blue-400">
              {formatCurrency(calculation.summary.grandTotal, false)}
            </div>
          </div>

          {session.discountPercentage > 0 && (
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {session.discountPercentage}% discount (cap: {formatCurrency(session.maxDiscountCap, false)})
            </div>
          )}
        </div>
      </Link>

      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
        <Link
          href={`/session/${session.id}`}
          className="flex-1 px-3 py-2 text-sm bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <Edit size={16} />
          Edit
        </Link>
        <button
          onClick={(e) => {
            e.preventDefault();
            onDuplicate(session.id);
          }}
          className="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center gap-2"
          title="Duplicate"
        >
          <Copy size={16} />
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            if (confirm(`Delete "${session.name}"?`)) {
              onDelete(session.id);
            }
          }}
          className="px-3 py-2 text-sm bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors flex items-center gap-2"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
