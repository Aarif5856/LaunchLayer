"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { PricingCard } from "./pricing-card"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = siteConfig.pricing.plans.map((plan) => {
    // Check if plan has 'price' property (Enterprise) or 'monthlyPrice' (Starter/Pro)
    if ('price' in plan) {
      // Enterprise plan - doesn't have isPopular, set to false
      return {
        name: plan.name,
        price: plan.price,
        description: plan.description,
        features: plan.features,
        isPopular: false,
      }
    } else {
      // Starter/Pro plan - check if isPopular exists
      const isPopular = 'isPopular' in plan ? Boolean(plan.isPopular) : false
      return {
        name: plan.name,
        price: isAnnual ? plan.annualPrice : plan.monthlyPrice,
        description: plan.description,
        features: plan.features,
        isPopular,
      }
    }
  })

  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, transparent pricing</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Always flexible to scale.
          </p>

          {/* Billing Toggle */}
          <motion.div 
            className="inline-flex items-center gap-4 bg-card border border-border rounded-full p-1 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Button
              variant={!isAnnual ? "default" : "ghost"}
              onClick={() => setIsAnnual(false)}
              className="rounded-full transition-all duration-300"
            >
              Monthly
            </Button>
            <Button 
              variant={isAnnual ? "default" : "ghost"} 
              onClick={() => setIsAnnual(true)} 
              className="rounded-full transition-all duration-300"
            >
              Annual
              <span className="ml-2 text-xs bg-primary/20 text-primary px-2 py-1 rounded">Save 20%</span>
            </Button>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <PricingCard {...plan} />
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-xl p-8 overflow-x-auto"
        >
          <h3 className="text-2xl font-bold text-foreground mb-8">Feature Comparison</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-foreground font-semibold">Feature</th>
                <th className="text-center py-4 px-4 text-foreground font-semibold">Starter</th>
                <th className="text-center py-4 px-4 text-foreground font-semibold">Pro</th>
                <th className="text-center py-4 px-4 text-foreground font-semibold">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {siteConfig.pricing.comparison.map((row, idx) => (
                <tr 
                  key={idx} 
                  className={`border-b border-border/50 ${idx % 2 === 0 ? 'bg-card/30' : ''}`}
                >
                  <td className="py-4 px-4 text-foreground">{row.feature}</td>
                  <td className="py-4 px-4 text-center">
                    {typeof row.starter === "boolean" ? (row.starter ? "✓" : "—") : row.starter}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {typeof row.pro === "boolean" ? (row.pro ? "✓" : "—") : row.pro}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {typeof row.enterprise === "boolean" ? (row.enterprise ? "✓" : "—") : row.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
