"use client"

import { motion } from "framer-motion"
import { FeatureCard } from "./feature-card"
import { siteConfig } from "@/config/site"
import * as LucideIcons from "lucide-react"

export function FeaturesSection() {
  const features = siteConfig.features.map((feature) => {
    const IconComponent = (LucideIcons as any)[feature.icon] || LucideIcons.Zap
    return {
      icon: <IconComponent className="text-primary" size={24} />,
      title: feature.title,
      description: feature.description,
    }
  })

  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Powerful features built for teams</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build, deploy, and scale modern applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
