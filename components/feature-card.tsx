"use client"

import { motion } from "framer-motion"
import type React from "react"

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      className="group relative h-full p-8 rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_0_40px_rgba(37,99,255,0.1)]"
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>

      {/* Thin blue border on hover - Linear style */}
      <div className="absolute inset-0 rounded-xl border border-primary/0 group-hover:border-primary/40 dark:group-hover:border-primary/30 transition-all duration-300 pointer-events-none"></div>
    </motion.div>
  )
}
