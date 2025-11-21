"use client";

import { useState } from "react";
import type { BillCalculation } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { Share2, Copy, Check } from "lucide-react";

interface ShareDialogProps {
  calculation: BillCalculation;
  sessionName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareDialog({ calculation, sessionName, isOpen, onClose }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generateShareText = () => {
    let text = `📊 ${sessionName}\n\n`;
    
    text += `Individual Breakdown:\n`;
    calculation.results.forEach((result) => {
      text += `\n${result.name}:\n`;
      text += `  Item: ${formatCurrency(result.itemPrice, false)}\n`;
      text += `  Discount: -${formatCurrency(result.actualDiscount, false)}\n`;
      text += `  Fees: +${formatCurrency(result.sharedFee, false)}\n`;
      text += `  Total: ${formatCurrency(result.finalBill, false)}\n`;
    });

    text += `\n━━━━━━━━━━━━━━━━━━━━\n`;
    text += `Grand Total: ${formatCurrency(calculation.summary.grandTotal, false)}\n`;
    
    return text;
  };

  const handleCopy = async () => {
    const text = generateShareText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleShare = async () => {
    const text = generateShareText();
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: sessionName,
          text: text,
        });
      } catch (error) {
        console.error("Failed to share:", error);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Share Results</h2>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <pre className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-sm whitespace-pre-wrap font-mono text-gray-900 dark:text-gray-100">
            {generateShareText()}
          </pre>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
          <button
            onClick={handleCopy}
            className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? "Copied!" : "Copy to Clipboard"}
          </button>

          {typeof navigator !== "undefined" && "share" in navigator && (
            <button
              onClick={handleShare}
              className="flex-1 px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Share2 size={18} />
              Share
            </button>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
