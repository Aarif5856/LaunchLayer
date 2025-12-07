"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Linkedin, Facebook } from "lucide-react"
import { Logo } from "@/components/logo"
import { siteConfig } from "@/config/site"

const XIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.207-6.807-5.952 6.807H2.48l7.732-8.835L1.254 2.25h6.554l4.707 6.225 5.7-6.225zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const iconMap: Record<string, any> = {
  X: XIcon,
  LinkedIn: Linkedin,
  Facebook: Facebook,
}

export function Footer() {
  const links = siteConfig.footer.links
  const socialIcons = siteConfig.footer.social.map((social) => ({
    icon: iconMap[social.name] || XIcon,
    label: social.name,
    url: social.url,
    ariaLabel: social.name,
  }))

  return (
    <footer className="bg-card/50 border-t border-border py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="col-span-2 md:col-span-1"
          >
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <Logo className="w-8 h-8 group-hover:-translate-y-0.5 transition-transform duration-300" />
              <span className="font-bold text-lg text-foreground">{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground">{siteConfig.tagline}</p>
          </motion.div>

          {/* Links */}
          {Object.entries(links).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (idx + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-semibold text-foreground mb-4">{category}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href={
                        item === "Documentation" ? "/docs" :
                          item === "API Reference" ? "/docs#api" :
                            item === "Security" ? "/docs#security" :
                              item === "Support" ? "/#faq" :
                                item === "About" ? "/#about" :
                                  `/#${item.toLowerCase()}`
                      }
                      className="text-sm text-muted-foreground hover:text-foreground transition"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-border pt-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2025 LaunchLayer. All rights reserved.</p>
            <div className="flex gap-4">
              {socialIcons.map(({ icon: Icon, label, url, ariaLabel }) => (
                <motion.a
                  key={label}
                  href={url}
                  className="relative text-muted-foreground transition-colors hover:text-primary p-2"
                  aria-label={ariaLabel}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Glow effect background */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/0 via-accent/0 to-primary/0 hover:from-primary/30 hover:via-accent/50 hover:to-primary/30 transition-all duration-300 blur-md" />
                  <Icon size={20} className="relative z-10" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
