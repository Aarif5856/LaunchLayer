"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      title: "Developer First",
      description: "Built by developers for developers with APIs and tools you love.",
    },
    {
      title: "Performance Focused",
      description: "Lightning-fast infrastructure optimized for production workloads.",
    },
    {
      title: "Security by Default",
      description: "Enterprise-grade security and compliance built into every layer.",
    },
  ]

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Built for modern teams</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              We believe in empowering teams with tools that scale. Our platform combines the power of modern web
              technologies with the reliability enterprises demand.
            </p>
            <div className="space-y-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-xl overflow-hidden border border-border">
              <img src="/collaborative-teamwork.png" alt="Team" className="w-full h-auto" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
