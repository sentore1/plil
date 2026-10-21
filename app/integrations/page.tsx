import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const integrationCategories = [
  {
    name: "DEVELOPER TOOLS",
    integrations: [
      { name: "GitHub", description: "Version control and collaboration" },
      { name: "GitLab", description: "DevOps platform" },
      { name: "Bitbucket", description: "Git repository management" },
      { name: "Linear", description: "Issue tracking" },
      { name: "Jira", description: "Project management" },
      { name: "Figma", description: "Design collaboration" },
    ],
  },
  {
    name: "COMMUNICATION",
    integrations: [
      { name: "Slack", description: "Team messaging" },
      { name: "Discord", description: "Community chat" },
      { name: "Microsoft Teams", description: "Workplace collaboration" },
      { name: "Telegram", description: "Instant messaging" },
      { name: "Twilio", description: "SMS and voice" },
      { name: "SendGrid", description: "Email delivery" },
    ],
  },
  {
    name: "DATABASES",
    integrations: [
      { name: "PostgreSQL", description: "Relational database" },
      { name: "MongoDB", description: "NoSQL database" },
      { name: "Redis", description: "In-memory data store" },
      { name: "MySQL", description: "Open-source database" },
      { name: "Supabase", description: "Backend as a service" },
      { name: "PlanetScale", description: "Serverless MySQL" },
    ],
  },
  {
    name: "CLOUD PLATFORMS",
    integrations: [
      { name: "AWS", description: "Amazon Web Services" },
      { name: "Google Cloud", description: "GCP infrastructure" },
      { name: "Azure", description: "Microsoft cloud" },
      { name: "Vercel", description: "Frontend deployment" },
      { name: "Netlify", description: "Web hosting" },
      { name: "Cloudflare", description: "CDN and security" },
    ],
  },
  {
    name: "PAYMENTS",
    integrations: [
      { name: "Stripe", description: "Payment processing" },
      { name: "PayPal", description: "Online payments" },
      { name: "Square", description: "Point of sale" },
      { name: "Paddle", description: "Billing platform" },
      { name: "LemonSqueezy", description: "Merchant of record" },
      { name: "Chargebee", description: "Subscription billing" },
    ],
  },
  {
    name: "AI & MACHINE LEARNING",
    integrations: [
      { name: "OpenAI", description: "GPT models" },
      { name: "Anthropic", description: "Claude AI" },
      { name: "Hugging Face", description: "ML models" },
      { name: "Replicate", description: "Model deployment" },
      { name: "Pinecone", description: "Vector database" },
      { name: "LangChain", description: "LLM framework" },
    ],
  },
  {
    name: "PRODUCTIVITY",
    integrations: [
      { name: "Notion", description: "Documentation" },
      { name: "Airtable", description: "Database spreadsheets" },
      { name: "Google Workspace", description: "Office suite" },
      { name: "Dropbox", description: "File storage" },
      { name: "Zapier", description: "Workflow automation" },
      { name: "Make", description: "Integration platform" },
    ],
  },
  {
    name: "MONITORING",
    integrations: [
      { name: "Datadog", description: "Infrastructure monitoring" },
      { name: "Sentry", description: "Error tracking" },
      { name: "LogRocket", description: "Session replay" },
      { name: "New Relic", description: "Application monitoring" },
      { name: "Grafana", description: "Analytics & monitoring" },
      { name: "PagerDuty", description: "Incident management" },
    ],
  },
];

export default function IntegrationsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden border-b border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto text-center">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                Ecosystem
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Works with everything
                <br />
                you already use
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
                200+ pre-built integrations. Connect your entire world in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/documentation"
                  className="inline-flex items-center justify-center px-8 h-11 text-sm font-medium bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors"
                >
                  View documentation
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 h-11 text-sm font-medium border border-foreground/20 rounded-full hover:bg-foreground/5 transition-colors"
                >
                  Request integration
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative py-16 border-b border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-display mb-2">200+</div>
                  <div className="text-sm text-muted-foreground">Integrations</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-display mb-2">5min</div>
                  <div className="text-sm text-muted-foreground">Avg. setup time</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-display mb-2">99.9%</div>
                  <div className="text-sm text-muted-foreground">API uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-display mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Sync support</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integrations Grid */}
        <section className="relative py-24">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto space-y-24">
              {integrationCategories.map((category) => (
                <div key={category.name}>
                  <h2 className="text-3xl font-intore uppercase mb-8 tracking-tight">
                    {category.name}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.integrations.map((integration) => (
                      <div
                        key={integration.name}
                        className="group border border-foreground/10 p-6 hover:border-foreground/20 hover:bg-foreground/[0.02] transition-all rounded-lg"
                      >
                        <h3 className="font-intore uppercase text-lg mb-2 tracking-tight">
                          {integration.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {integration.description}
                        </p>
                        <button className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors opacity-0 group-hover:opacity-100">
                          Learn more →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 bg-foreground/[0.02] border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-8">
                Don't see your integration?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We're constantly adding new integrations. Request one or build your own with our API.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 h-11 text-sm font-medium bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors"
                >
                  Request integration
                </a>
                <a
                  href="/api-reference"
                  className="inline-flex items-center justify-center px-8 h-11 text-sm font-medium border border-foreground/20 rounded-full hover:bg-foreground/5 transition-colors"
                >
                  Build with our API
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
