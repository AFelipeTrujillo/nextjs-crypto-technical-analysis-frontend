import type { KlineResponse} from "@/types/kline";

const API_BASE = "http://localhost:8080"

export async function fetchKlines(symbol: string): Promise<KlineResponse> {
    const res = await fetch(`${API_BASE}/klines?symbol=${symbol}`)
    
    if (!res.ok) {
        throw new Error(`Failed to fetch klines: ${res.status} ${res.statusText}`)
    }

    return res.json()
}