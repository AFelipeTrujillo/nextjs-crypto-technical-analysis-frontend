"use client";

import { TrendingUp, TrendingDown, DollarSign, BarChart3, Activity } from "lucide-react";
import type { Kline } from "@/types/kline";

interface KpiCardsProps {
  klines: Kline[];
}

export default function KpiCards({ klines }: KpiCardsProps) {
  if (klines.length === 0) return null;

  const latest = klines[klines.length - 1];
  const first = klines[0];

  const currentPrice = latest.close_price;
  const highPrice = Math.max(...klines.map((k) => k.high_price));
  const lowPrice = Math.min(...klines.map((k) => k.low_price));
  const totalVolume = klines.reduce((sum, k) => sum + k.volume, 0);
  const changePercent = ((currentPrice - first.close_price) / first.close_price) * 100;
  const isUp = changePercent >= 0;

  const cards = [
    {
      label: "Current Price",
      value: `$${currentPrice.toLocaleString()}`,
      icon: DollarSign,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      label: "24h Change",
      value: `${isUp ? "+" : ""}${changePercent.toFixed(2)}%`,
      icon: isUp ? TrendingUp : TrendingDown,
      color: isUp ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400",
    },
    {
      label: "High (1000h)",
      value: `$${highPrice.toLocaleString()}`,
      icon: BarChart3,
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Low (1000h)",
      value: `$${lowPrice.toLocaleString()}`,
      icon: BarChart3,
      color: "text-red-600 dark:text-red-400",
    },
    {
      label: "Volume (1000h)",
      value: `${totalVolume.toLocaleString(undefined, { maximumFractionDigits: 0 })} BTC`,
      icon: Activity,
      color: "text-purple-600 dark:text-purple-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-700"
        >
          <div className="flex items-center gap-2 mb-2">
            <card.icon className={`w-4 h-4 ${card.color}`} />
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
              {card.label}
            </span>
          </div>
          <p className={`text-lg font-bold ${card.color}`}>{card.value}</p>
        </div>
      ))}
    </div>
  );
}