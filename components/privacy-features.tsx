import { Shield, Eye, Lock, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"

export function PrivacyFeatures() {
  const features = [
    {
      icon: Shield,
      title: "Private Swaps",
      description: "Your transactions are shielded from public view",
    },
    {
      icon: Eye,
      title: "No Tracking",
      description: "Zero on-chain transaction history",
    },
    {
      icon: Lock,
      title: "Encrypted Routes",
      description: "Multi-hop routing for maximum privacy",
    },
    {
      icon: Zap,
      title: "Fast Execution",
      description: "Instant swaps with privacy protection",
    },
  ]

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Privacy Features</h3>
      <div className="space-y-3">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={index}
              className="flex gap-3 p-3 bg-secondary rounded-lg border border-border hover:border-primary/50 transition"
            >
              <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">{feature.title}</p>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
