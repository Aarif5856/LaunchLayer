"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ProductPreviewSection() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const tabVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  }

  return (
    <section className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Powerful interface</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Intuitive design that scales with your needs.
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8 bg-card border border-border rounded-full p-1">
            <TabsTrigger value="dashboard" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-white">Dashboard</TabsTrigger>
            <TabsTrigger value="analytics" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-white">Analytics</TabsTrigger>
            <TabsTrigger value="team" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-white">Team</TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <TabsContent value="dashboard" className="mt-0">
                <div className="relative rounded-xl overflow-hidden border border-border bg-card shadow-[0_4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_0_80px_-10px_rgba(37,99,255,0.15)]">
                  <div className="aspect-video bg-gradient-to-br from-primary/5 via-primary/3 to-background dark:from-primary/5 dark:via-primary/3 flex items-center justify-center">
                    <img src="/general-dashboard-interface.png" alt="Dashboard" className="w-full h-full object-cover" />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="mt-0">
                <div className="relative rounded-xl overflow-hidden border border-border bg-card shadow-[0_4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_0_80px_-10px_rgba(37,99,255,0.15)]">
                  <div className="aspect-video bg-gradient-to-br from-primary/5 via-primary/3 to-background dark:from-primary/5 dark:via-primary/3 flex items-center justify-center">
                    <img src="/analytics-charts.jpg" alt="Analytics" className="w-full h-full object-cover" />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="team" className="mt-0">
                <div className="relative rounded-xl overflow-hidden border border-border bg-card shadow-[0_4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_0_80px_-10px_rgba(37,99,255,0.15)]">
                  <div className="aspect-video bg-gradient-to-br from-primary/5 via-primary/3 to-background dark:from-primary/5 dark:via-primary/3 flex items-center justify-center">
                    <img src="/team-collaboration.png" alt="Team" className="w-full h-full object-cover" />
                  </div>
                </div>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </div>
    </section>
  )
}
