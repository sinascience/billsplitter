"use client";

import Link from "next/link";
import { Receipt } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
              <Receipt size={24} />
              Bill Splitter
            </Link>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link
                href="/new"
                className="px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors font-semibold shadow-sm"
              >
                New Session
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main className="min-h-[calc(100vh-3rem)]">
        {children}
      </main>
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>Bill Splitter PWA - Split bills fairly with discount caps</p>
        </div>
      </footer>
    </>
  );
}
