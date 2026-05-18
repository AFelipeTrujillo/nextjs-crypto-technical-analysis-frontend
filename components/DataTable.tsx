"use client";

import { useState } from "react";
import type { Kline } from "@/types/kline";

interface DataTableProps {
  klines: Kline[];
}

const ITEMS_PER_PAGE = 20;

/** Format timestamp */
function formatDate(ms: number): string {
  return new Date(ms).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Format price */
function formatPrice(value: number): string {
  return `$${value.toLocaleString()}`;
}

export default function DataTable({ klines }: DataTableProps) {
  const [page, setPage] = useState(0);

  // Show most recent first
  const sorted = [...klines].reverse();
  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const currentData = sorted.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-700">
      <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
        Price History
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700">
              <th className="text-left py-2 px-3 font-medium text-zinc-500 dark:text-zinc-400">Date</th>
              <th className="text-right py-2 px-3 font-medium text-zinc-500 dark:text-zinc-400">Open</th>
              <th className="text-right py-2 px-3 font-medium text-zinc-500 dark:text-zinc-400">High</th>
              <th className="text-right py-2 px-3 font-medium text-zinc-500 dark:text-zinc-400">Low</th>
              <th className="text-right py-2 px-3 font-medium text-zinc-500 dark:text-zinc-400">Close</th>
              <th className="text-right py-2 px-3 font-medium text-zinc-500 dark:text-zinc-400">Volume</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((kline, i) => (
              <tr
                key={kline.open_time}
                className={`border-b border-zinc-100 dark:border-zinc-700/50 ${
                  i % 2 === 0 ? "bg-zinc-50 dark:bg-zinc-800/50" : ""
                }`}
              >
                <td className="py-2 px-3 text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                  {formatDate(kline.open_time)}
                </td>
                <td className="py-2 px-3 text-right font-mono">{formatPrice(kline.open_price)}</td>
                <td className="py-2 px-3 text-right font-mono text-emerald-600">{formatPrice(kline.high_price)}</td>
                <td className="py-2 px-3 text-right font-mono text-red-500">{formatPrice(kline.low_price)}</td>
                <td className="py-2 px-3 text-right font-mono font-semibold">{formatPrice(kline.close_price)}</td>
                <td className="py-2 px-3 text-right font-mono text-zinc-500">
                  {kline.volume.toFixed(4)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-700">
        <p className="text-xs text-zinc-500">
          Page {page + 1} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(Math.max(0, page - 1))}
            disabled={page === 0}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 disabled:opacity-40 hover:bg-zinc-200 dark:hover:bg-zinc-600 transition-colors"
          >
            ← Prev
          </button>
          <button
            onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
            disabled={page >= totalPages - 1}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 disabled:opacity-40 hover:bg-zinc-200 dark:hover:bg-zinc-600 transition-colors"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}