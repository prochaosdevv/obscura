"use client"

import { ArrowDownUp, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useState } from "react"

export function SwapInterface() {
  const [fromAmount, setFromAmount] = useState("")
  const [toAmount, setToAmount] = useState("")

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Swap Tokens</h2>
        <button className="p-2 hover:bg-secondary rounded-lg transition">
          <Settings className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="space-y-4">
        {/* From Token */}
        <div className="bg-secondary rounded-lg p-4 border border-border">
          <label className="text-xs text-muted-foreground mb-2 block">From</label>
          <div className="flex items-center justify-between">
            <input
              type="number"
              placeholder="0.00"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              className="bg-transparent text-2xl font-semibold text-foreground outline-none w-full"
            />
            <button className="flex items-center gap-2 bg-card hover:bg-card/80 px-3 py-2 rounded-lg transition">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent" />
              <span className="text-sm font-medium text-foreground">ETH</span>
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Balance: 2.5 ETH</p>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button className="p-2 bg-primary hover:bg-primary/90 rounded-lg transition">
            <ArrowDownUp className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>

        {/* To Token */}
        <div className="bg-secondary rounded-lg p-4 border border-border">
          <label className="text-xs text-muted-foreground mb-2 block">To</label>
          <div className="flex items-center justify-between">
            <input
              type="number"
              placeholder="0.00"
              value={toAmount}
              onChange={(e) => setToAmount(e.target.value)}
              className="bg-transparent text-2xl font-semibold text-foreground outline-none w-full"
            />
            <button className="flex items-center gap-2 bg-card hover:bg-card/80 px-3 py-2 rounded-lg transition">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent to-primary" />
              <span className="text-sm font-medium text-foreground">USDC</span>
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Balance: 0 USDC</p>
        </div>

        {/* Price Info */}
        <div className="bg-secondary rounded-lg p-3 border border-border space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Price</span>
            <span className="text-foreground">1 ETH = 2,450 USDC</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Fee</span>
            <span className="text-foreground">0.3%</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Slippage</span>
            <span className="text-foreground">0.5%</span>
          </div>
        </div>

        {/* Swap Button */}
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base font-semibold">
          Swap
        </Button>
      </div>
    </Card>
  )
}
