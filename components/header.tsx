"use client"

import { Lock, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Lock className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">PrivacyDEX</h1>
            <p className="text-xs text-muted-foreground">Goerli Testnet</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Swap
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Liquidity
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Privacy
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
            Docs
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <Button className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
            Connect Wallet
          </Button>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-card rounded-lg transition">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
