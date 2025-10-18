import { Header } from "@/components/header"
import { SwapInterface } from "@/components/swap-interface"
import { PrivacyFeatures } from "@/components/privacy-features"
import { RecentTrades } from "@/components/recent-trades"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SwapInterface />
          </div>
          <div className="space-y-6">
            <PrivacyFeatures />
            <RecentTrades />
          </div>
        </div>
      </main>
    </div>
  )
}
