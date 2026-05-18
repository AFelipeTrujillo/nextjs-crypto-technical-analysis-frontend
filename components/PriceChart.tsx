"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import type { Kline } from "@/types/kline";

interface PriceChartProps {
  klines: Kline[];
}

/** Format timestamp to readable date */
function formatTime(ms: number): string {
  const date = new Date(ms);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
  });
}

/** Format price for tooltip */
function formatPrice(value: number): string {
  return `$${value.toLocaleString()}`;
}

export default function PriceChart({ klines }: PriceChartProps) {
  // Transform data for Recharts format
  const chartData = klines.map((k) => ({
    time: k.open_time,
    label: formatTime(k.open_time),
    price: k.close_price,
  }));

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-700">
      <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
        BTC/USDT - Close Price
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11 }}
            interval={Math.floor(klines.length / 8)} // show ~8 labels
            stroke="#a1a1aa"
          />
          <YAxis
            domain={["auto", "auto"]}
            tick={{ fontSize: 11 }}
            tickFormatter={(v: number) => `$${v.toLocaleString()}`}
            stroke="#a1a1aa"
          />
          <Tooltip
            formatter={(value: number) => [formatPrice(value), "Price"]}
            labelFormatter={(label) => label}
            contentStyle={{
              backgroundColor: "rgba(255,255,255,0.95)",
              border: "1px solid #e4e4e7",
              borderRadius: "8px",
              fontSize: "13px",
            }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#2563eb" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}