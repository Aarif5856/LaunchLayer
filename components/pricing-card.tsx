"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface PricingCardProps {
  name: string
  price: string
  description: string
  features: readonly string[]
  isPopular?: boolean
}

export function PricingCard({ name, price, description, features, isPopular }: PricingCardProps) {
  return (
    <motion.div
      className={`relative rounded-xl border p-8 transition-all duration-300 ${
        isPopular
          ? "border-primary/40 bg-primary/5 dark:bg-primary/10 scale-105 md:scale-110 shadow-[0_4px_24px_rgba(37,99,255,0.12)] dark:shadow-[0_0_40px_rgba(37,99,255,0.15)]"
          : "border-border bg-card shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_0_40px_rgba(37,99,255,0.1)]"
      }`}
      whileHover={{ y: isPopular ? 0 : -5, scale: isPopular ? 1.05 : 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-primary px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg">
            Recommended
          </span>
        </div>
      )}

      <h3 className="text-2xl font-bold text-foreground mb-2">{name}</h3>
      <p className="text-muted-foreground text-sm mb-6">{description}</p>

      <div className="mb-6">
        <span className="text-4xl font-bold text-foreground">${price}</span>
        <span className="text-muted-foreground text-sm">/month</span>
      </div>

      <Button className="w-full mb-8" variant={isPopular ? "default" : "outline"}>
        Get Started
      </Button>

      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <Check className="text-primary mt-0.5 flex-shrink-0" size={20} />
            <span className="text-sm text-foreground leading-relaxed">{feature}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
