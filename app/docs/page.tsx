import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

const docsSections = [
  { title: "Overview", href: "#overview" },
  { title: "Getting Started", href: "#getting-started" },
  { title: "API Reference", href: "#api" },
  { title: "Security", href: "#security" },
]

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="flex max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 flex-shrink-0 mr-12">
          <nav className="sticky top-24 space-y-2">
            {docsSections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-card rounded-lg transition-colors"
              >
                {section.title}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Documentation</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Everything you need to get started with {process.env.NEXT_PUBLIC_SITE_NAME || "LaunchLayer"}.
          </p>

          <section id="overview" className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Overview</h2>
            <p className="text-muted-foreground mb-4">
              LaunchLayer is an enterprise SaaS platform designed to streamline the process of building, deploying, and
              scaling modern web applications.
            </p>
            <p className="text-muted-foreground">
              Our platform provides comprehensive tools and infrastructure to help teams ship faster with confidence.
            </p>
          </section>

          <section id="getting-started" className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Getting Started</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">1. Create an account</h3>
                <p className="text-muted-foreground">
                  Sign up for a free account to get started. No credit card required for the trial period.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">2. Set up your project</h3>
                <p className="text-muted-foreground">
                  Create your first project and configure your deployment settings.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">3. Deploy</h3>
                <p className="text-muted-foreground">
                  Connect your repository and deploy your application with a single click.
                </p>
              </div>
            </div>
          </section>

          <section id="api" className="mb-16">
            <h2 className="text-3xl font-bold mb-4">API Reference</h2>
            <p className="text-muted-foreground mb-4">
              LaunchLayer provides a comprehensive REST API and GraphQL endpoint for programmatic access to all
              platform features.
            </p>
            <div className="bg-card border border-border rounded-lg p-6 mt-4">
              <code className="text-sm">
                <pre>{`GET https://api.launchlayer.com/v1/projects
Authorization: Bearer YOUR_API_KEY`}</pre>
              </code>
            </div>
          </section>

          <section id="security" className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Security</h2>
            <p className="text-muted-foreground mb-4">
              Security is our top priority. We use industry-leading encryption and comply with the highest standards.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>End-to-end encryption for all data</li>
              <li>SOC 2 Type II certified</li>
              <li>GDPR and ISO 27001 compliant</li>
              <li>Regular security audits and penetration testing</li>
            </ul>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}

