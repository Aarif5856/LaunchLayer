"use client"

import { motion, type Variants } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, TrendingUp, Users } from "lucide-react"
import { siteConfig } from "@/config/site"
import * as LucideIcons from "lucide-react"

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] as const },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background gradient orbs - edge-to-edge */}
      <div className="absolute top-0 -left-[20%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-float"></div>
      <div
        className="absolute bottom-0 -right-[20%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-float"
        style={{ animationDelay: "1s" }}
      ></div>

      <motion.div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
            <p className="text-sm font-medium text-primary">✨ Launch your product faster</p>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground mb-6">
            {siteConfig.tagline.split(" ").slice(0, -3).join(" ")}{" "}
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
              {siteConfig.tagline.split(" ").slice(-3).join(" ")}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {siteConfig.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="group bg-primary hover:bg-primary/90 text-white">
              {siteConfig.primaryCta}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="hover:bg-primary/8">
              {siteConfig.secondaryCta}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {siteConfig.stats.map((stat, index) => {
              const IconComponent = (LucideIcons as any)[stat.icon] || Zap
              return (
                <motion.div key={index} variants={itemVariants} className="text-center">
                  <div className="flex justify-center mb-2">
                    <IconComponent className="text-primary" size={28} />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
