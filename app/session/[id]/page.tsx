"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ParticipantForm } from "@/components/ParticipantForm";
import { DiscountSettings } from "@/components/DiscountSettings";
import { FeeSettings } from "@/components/FeeSettings";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import { CalculationSummary } from "@/components/CalculationSummary";
import { ShareDialog } from "@/components/ShareDialog";
import { useBillSession } from "@/hooks/useBillSession";
import { ArrowLeft, Share2, Trash2 } from "lucide-react";
import Link from "next/link";
import { use } from "react";

export default function SessionPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [showShareDialog, setShowShareDialog] = useState(false);
  
  // Unwrap the params promise
  const { id } = use(params);
  
  const {
    session,
    calculation,
    isLoading,
    updateSession,
    save,
    deleteSession,
    addParticipant,
    updateParticipant,
    removeParticipant,
    toggleParticipant,
  } = useBillSession(id);

  useEffect(() => {
    if (!isLoading && !session) {
      router.push("/");
    }
  }, [isLoading, session, router]);

  const handleSave = () => {
    save();
    router.push("/");
  };

  const handleDelete = () => {
    if (confirm(`Delete "${session?.name}"?`)) {
      deleteSession();
      router.push("/");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-3rem)]">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-6"
      >
        <ArrowLeft size={20} />
        Back to Sessions
      </Link>

      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {session.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Edit participants, discounts, and fees
          </p>
        </div>
        <div className="flex gap-2">
          {calculation && session.participants.some((p) => p.isActive) && (
            <button
              onClick={() => setShowShareDialog(true)}
              className="px-4 py-2 bg-green-500 dark:bg-green-600 text-white rounded-lg hover:bg-green-600 dark:hover:bg-green-700 flex items-center gap-2"
            >
              <Share2 size={18} />
              Share
            </button>
          )}
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500 dark:bg-red-600 text-white rounded-lg hover:bg-red-600 dark:hover:bg-red-700 flex items-center gap-2"
          >
            <Trash2 size={18} />
            Delete
          </button>
        </div>
      </div>

      <div className="space-y-6">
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
            Save Changes
          </button>
          <Link
            href="/"
            className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-semibold"
          >
            Cancel
          </Link>
        </div>
      </div>

      {/* Share Dialog */}
      {calculation && (
        <ShareDialog
          calculation={calculation}
          sessionName={session.name}
          isOpen={showShareDialog}
          onClose={() => setShowShareDialog(false)}
        />
      )}
    </div>
  );
}
