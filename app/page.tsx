import { fetchKlines } from "@/lib/api";
import KpiCards from "@/components/KpiCards";
import PriceChart from "@/components/PriceChart";
import CandlestickChart from "@/components/CandlestickChart";
import DataTable from "@/components/DataTable";

export default async function HomePage() {
  const data = await fetchKlines("BTCUSDT");
  const klines = data.klines;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">BTC/USDT Dashboard</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Last {klines.length} hours of price data
        </p>
      </div>

      {/* KPI Cards */}
      <KpiCards klines={klines} />

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <PriceChart klines={klines} />
      </div>

      {/* Data Table */}
      <DataTable klines={klines} />
    </div>
  );
}