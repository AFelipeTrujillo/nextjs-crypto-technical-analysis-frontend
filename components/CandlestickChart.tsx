"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ComposedChart,
  Line,
} from "recharts";
import type { Kline } from "@/types/kline";

interface CandlestickChartProps {
  klines: Kline[];
}

/** Format timestamp */
function formatTime(ms: number): string {
  const date = new Date(ms);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
  });
}

/** Format price */
function formatPrice(value: number): string {
  return `$${value.toLocaleString()}`;
}

export default function CandlestickChart({ klines }: CandlestickChartProps) {
  // Take the last 100 candles for a readable chart
  const visibleKlines = klines.slice(-100);

  // Transform data for the chart
  const chartData = visibleKlines.map((k) => {
    const isUp = k.close_price >= k.open_price;
    return {
      time: k.open_time,
      label: formatTime(k.open_time),
      open: k.open_price,
      close: k.close_price,
      high: k.high_price,
      low: k.low_price,
      isUp,
      // For the candle body (difference between open and close)
      bodySize: Math.abs(k.close_price - k.open_price),
      // Wick (shadow) top and bottom
      wickTop: k.high_price - Math.max(k.open_price, k.close_price),
      wickBottom: Math.min(k.open_price, k.close_price) - k.low_price,
      // Base value for the bar (the lower of open/close)
      baseValue: Math.min(k.open_price, k.close_price),
    };
  });

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-3 text-sm shadow-lg">
        <p className="font-medium mb-1 text-zinc-900 dark:text-zinc-100">{d.label}</p>
        <p className="text-emerald-600">Open: {formatPrice(d.open)}</p>
        <p className="text-red-500">Close: {formatPrice(d.close)}</p>
        <p className="text-zinc-500">High: {formatPrice(d.high)}</p>
        <p className="text-zinc-500">Low: {formatPrice(d.low)}</p>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-700">
      <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
        BTC/USDT - Candlestick (last 100 hours)
      </h2>

      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />

          <XAxis
            dataKey="label"
            tick={{ fontSize: 10 }}
            interval={Math.floor(chartData.length / 6)}
            stroke="#a1a1aa"
          />

          <YAxis
            domain={["auto", "auto"]}
            tick={{ fontSize: 11 }}
            tickFormatter={(v: number) => `$${v.toLocaleString()}`}
            stroke="#a1a1aa"
          />

          <Tooltip content={<CustomTooltip />} />

          {/* Wick (shadow) - thin line from high to low */}
          <Bar dataKey="wickTop" stackId="wick" fill="transparent" stroke="#71717a" strokeWidth={1} />
          <Bar dataKey="bodySize" stackId="body" fill="transparent" stroke="#71717a" strokeWidth={1} />
          <Bar dataKey="wickBottom" stackId="wick" fill="transparent" stroke="#71717a" strokeWidth={1} />

          {/* Candle body - green if up, red if down */}
          {chartData.map((entry, index) => (
            <Bar
              key={index}
              dataKey="bodySize"
              fill={entry.isUp ? "#22c55e" : "#ef4444"}
              stackId="body"
              stroke={entry.isUp ? "#16a34a" : "#dc2626"}
              strokeWidth={1}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
