"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ParticipantForm } from "@/components/ParticipantForm";
import { DiscountSettings } from "@/components/DiscountSettings";
import { FeeSettings } from "@/components/FeeSettings";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import { CalculationSummary } from "@/components/CalculationSummary";
import { useBillSession } from "@/hooks/useBillSession";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewSessionPage() {
  const router = useRouter();
  const [sessionName, setSessionName] = useState("");
  const {
    session,
    calculation,
    createSession,
    updateSession,
    save,
    addParticipant,
    updateParticipant,
    removeParticipant,
    toggleParticipant,
  } = useBillSession();

  const handleCreateSession = () => {
    if (!sessionName.trim()) {
      alert("Please enter a session name");
      return;
    }
    createSession(sessionName);
  };

  const handleSave = () => {
    if (!session) return;
    
    if (session.participants.length === 0) {
      alert("Please add at least one participant");
      return;
    }

    save();
    router.push("/");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-6"
      >
        <ArrowLeft size={20} />
        Back to Sessions
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Create New Session
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Add participants, set discounts, and calculate the split
        </p>
      </div>

      {!session ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Session Name
          </label>
          <input
            type="text"
            placeholder="e.g., Team Lunch - May 19"
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleCreateSession()}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 mb-4"
            autoFocus
          />
          <button
            onClick={handleCreateSession}
            disabled={!sessionName.trim()}
            className="w-full px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-sm"
          >
            Create Session
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Session name display */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{session.name}</h2>
          </div>

          {/* Participants */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <ParticipantForm
              participants={session.participants}
              onAdd={addParticipant}
              onUpdate={updateParticipant}
              onRemove={removeParticipant}
              onToggle={toggleParticipant}
            />
          </div>

          {/* Discount Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <DiscountSettings
              discountPercentage={session.discountPercentage}
              maxDiscountCap={session.maxDiscountCap}
              onDiscountPercentageChange={(value) =>
                updateSession({ discountPercentage: value })
              }
              onMaxDiscountCapChange={(value) =>
                updateSession({ maxDiscountCap: value })
              }
            />
          </div>

          {/* Fee Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <FeeSettings
              shippingCost={session.shippingCost}
              serviceFee={session.serviceFee}
              taxPercentage={session.taxPercentage}
              onShippingCostChange={(value) =>
                updateSession({ shippingCost: value })
              }
              onServiceFeeChange={(value) =>
                updateSession({ serviceFee: value })
              }
              onTaxPercentageChange={(value) =>
                updateSession({ taxPercentage: value })
              }
            />
          </div>

          {/* Results */}
          {calculation && session.participants.some((p) => p.isActive) && (
            <>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <ResultsDisplay calculation={calculation} />
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <CalculationSummary calculation={calculation} />
              </div>
            </>
          )}

          {/* Save button */}
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 font-semibold"
            >
              Save Session
            </button>
            <Link
              href="/"
              className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-semibold"
            >
              Cancel
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
