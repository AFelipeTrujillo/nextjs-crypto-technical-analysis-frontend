export interface Kline {
    open_time: number
    open_price: number
    high_price: number
    low_price: number
    close_price: number
    volume: number
    close_time: number
}

export interface KlineResponse {
    klines: Kline[]
  }
  