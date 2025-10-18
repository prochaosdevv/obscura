import { Card } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

export function RecentTrades() {
  const trades = [
    { from: "ETH", to: "USDC", amount: "0.5", time: "2 min ago" },
    { from: "DAI", to: "ETH", amount: "1000", time: "15 min ago" },
    { from: "USDC", to: "DAI", amount: "2500", time: "1 hour ago" },
  ]

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Recent Trades</h3>
      </div>
      <div className="space-y-3">
        {trades.map((trade, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border"
          >
            <div>
              <p className="text-sm font-medium text-foreground">
                {trade.from} → {trade.to}
              </p>
              <p className="text-xs text-muted-foreground">{trade.time}</p>
            </div>
            <p className="text-sm font-semibold text-accent">{trade.amount}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
