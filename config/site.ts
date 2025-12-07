export const siteConfig = {
  name: "LaunchLayer",
  tagline: "The complete platform to build the web.",
  description: "Enterprise-grade tools for shipping faster. Build, deploy, and scale with confidence using our unified platform.",
  primaryCta: "Get Started Free",
  secondaryCta: "Watch Demo",
  stats: [
    { label: "Faster to market", value: "98%", icon: "Zap" },
    { label: "Performance boost", value: "300%", icon: "TrendingUp" },
    { label: "Active users", value: "50K+", icon: "Users" },
  ],
  features: [
    {
      icon: "Zap",
      title: "Lightning Fast",
      description: "Built for performance with edge computing and global CDN distribution.",
    },
    {
      icon: "Lock",
      title: "Enterprise Security",
      description: "Bank-grade security with SSO, SAML, and compliance certifications.",
    },
    {
      icon: "Globe",
      title: "Global Scale",
      description: "Deploy to 300+ regions with automatic failover and disaster recovery.",
    },
    {
      icon: "BarChart",
      title: "Advanced Analytics",
      description: "Real-time insights and detailed metrics for data-driven decisions.",
    },
    {
      icon: "Users",
      title: "Team Collaboration",
      description: "Built-in tools for seamless team communication and workflow.",
    },
    {
      icon: "Webhook",
      title: "API First",
      description: "Comprehensive REST and GraphQL APIs for unlimited integration.",
    },
  ],
  pricing: {
    plans: [
      {
        name: "Starter",
        monthlyPrice: "19",
        annualPrice: "15",
        description: "For individuals and small projects",
        features: [
          "Up to 10 projects",
          "5 GB storage",
          "Basic analytics",
          "Community support",
          "Shared hosting",
        ],
      },
      {
        name: "Pro",
        monthlyPrice: "49",
        annualPrice: "40",
        description: "For growing teams",
        features: [
          "Unlimited projects",
          "500 GB storage",
          "Advanced analytics",
          "Priority support",
          "Global CDN",
          "Team collaboration",
          "Custom domains",
        ],
        isPopular: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "For large organizations",
        features: [
          "Unlimited everything",
          "Dedicated support",
          "SLA guarantee",
          "SSO & SAML",
          "Custom integrations",
          "Advanced security",
          "On-premise options",
        ],
      },
    ],
    comparison: [
      { feature: "API Access", starter: true, pro: true, enterprise: true },
      { feature: "Custom Domain", starter: false, pro: true, enterprise: true },
      { feature: "Team Members", starter: "1", pro: "Unlimited", enterprise: "Unlimited" },
      { feature: "Priority Support", starter: false, pro: true, enterprise: true },
      { feature: "SLA Guarantee", starter: false, pro: false, enterprise: true },
    ],
  },
  testimonials: [
    {
      quote: "LaunchLayer has transformed how we deploy applications. The time savings alone have paid for the platform 10x over.",
      author: "Sarah Chen",
      role: "Engineering Lead, TechCorp",
      avatar: "", // Empty string will use initials from AvatarFallback
    },
    {
      quote: "The analytics dashboard gives us insights we never had before. Our team makes better decisions faster now.",
      author: "Marcus Johnson",
      role: "Product Manager, InnovateLabs",
      avatar: "", // Empty string will use initials from AvatarFallback
    },
    {
      quote: "Security and compliance were our biggest concerns. LaunchLayer checked every box and made the process simple.",
      author: "Elena Rodriguez",
      role: "CTO, SecureScale",
      avatar: "", // Empty string will use initials from AvatarFallback
    },
    {
      quote: "The API is so well-designed. Integration took hours instead of days. Highly recommend.",
      author: "David Park",
      role: "Developer, CodeFlow",
      avatar: "", // Empty string will use initials from AvatarFallback
    },
    {
      quote: "Customer support is incredible. Real humans, real solutions. This is the standard every platform should meet.",
      author: "Lisa Wong",
      role: "Founder, StartupHub",
      avatar: "", // Empty string will use initials from AvatarFallback
    },
  ],
  faqs: [
    {
      question: "What is LaunchLayer?",
      answer: "LaunchLayer is an enterprise SaaS platform designed to streamline the process of building, deploying, and scaling modern web applications. We provide comprehensive tools and infrastructure to help teams ship faster.",
    },
    {
      question: "How does pricing work?",
      answer: "We offer flexible pricing with three tiers: Starter for individuals, Pro for growing teams, and Enterprise for large organizations. All plans include a 14-day free trial with full access to features.",
    },
    {
      question: "Can I switch plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we prorate charges based on your billing cycle.",
    },
    {
      question: "What support do you offer?",
      answer: "We provide email support for all plans, with Starter plans receiving standard support and Pro/Enterprise plans receiving priority support with guaranteed response times.",
    },
    {
      question: "Is there a free tier?",
      answer: "While we don't have a permanent free tier, all new users get a 14-day free trial with full access to all features in the Pro plan. No credit card required.",
    },
    {
      question: "How is my data secured?",
      answer: "We use industry-leading encryption, regular security audits, and comply with GDPR, SOC 2, and ISO 27001 standards. Enterprise plans include additional security features like SSO and SAML.",
    },
  ],
  footer: {
    links: {
      Product: ["Features", "Pricing", "Security", "Roadmap"],
      Company: ["About", "Blog", "Careers", "Contact"],
      Resources: ["Documentation", "API Reference", "Community", "Support"],
      Legal: ["Privacy", "Terms", "Cookies", "Compliance"],
    },
    social: [
      { name: "X", url: "#" },
      { name: "LinkedIn", url: "#" },
      { name: "Facebook", url: "#" },
    ],
  },
} as const

