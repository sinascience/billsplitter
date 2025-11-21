"use client";

import { Receipt } from "lucide-react";
import Link from "next/link";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6">
        <Receipt className="text-blue-500 dark:text-blue-400" size={48} />
      </div>
      
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">No Sessions Yet</h2>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-8 max-w-md">
        Create your first bill splitting session to get started. Split bills fairly with discount caps!
      </p>

      <Link
        href="/new"
        className="px-6 py-3 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors font-semibold shadow-sm"
      >
        Create New Session
      </Link>

      <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg max-w-md border border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">How it works:</h3>
        <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li>1. Add participants and their item prices</li>
          <li>2. Set discount percentage and maximum cap</li>
          <li>3. Add shipping and service fees (optional)</li>
          <li>4. See fair split with automatic calculations</li>
        </ol>
      </div>
    </div>
  );
}
