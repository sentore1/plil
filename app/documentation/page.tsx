import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const categories = [
  {
    title: "Getting Started",
    description: "Quick start guides and installation instructions",
    articles: [
      { title: "Introduction to aplil", time: "5 min read" },
      { title: "Create your first model", time: "10 min read" },
      { title: "Predict your first event", time: "8 min read" },
      { title: "Environment setup", time: "12 min read" },
    ],
  },
  {
    title: "Core Concepts",
    description: "Learn about the fundamental concepts of aplil",
    articles: [
      { title: "Models & Organizations", time: "6 min read" },
      { title: "Predictions & Previews", time: "8 min read" },
      { title: "Environment Variables", time: "5 min read" },
      { title: "Build Configuration", time: "10 min read" },
    ],
  },
  {
    title: "Guides & Tutorials",
    description: "Step-by-step tutorials and best practices",
    articles: [
      { title: "Building a REST API", time: "20 min read" },
      { title: "Setting up CI/CD", time: "15 min read" },
      { title: "Custom domains & SSL", time: "10 min read" },
      { title: "Monitoring & Prediction", time: "12 min read" },
    ],
  },
  {
    title: "Integrations",
    description: "Connect aplil with your favorite tools",
    articles: [
      { title: "GitHub Integration", time: "8 min read" },
      { title: "Slack Notifications", time: "5 min read" },
      { title: "Webhooks & Events", time: "10 min read" },
      { title: "Third-party Services", time: "12 min read" },
    ],
  },
];

const popularDocs = [
  {
    title: "Quick Start Guide",
    description: "Get up and running with aplil in under 5 minutes",
    category: "GETTING STARTED",
  },
  {
    title: "CLI Reference",
    description: "Complete command-line interface documentation",
    category: "REFERENCE",
  },
  {
    title: "Prediction Best Practices",
    description: "Learn how to optimize your predictions",
    category: "GUIDES",
  },
];

export default function DocumentationPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                Documentation
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Everything you foresee
                <br />
                <span className="text-muted-foreground">to predict with aplil</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-12">
                Comprehensive guides, tutorials, and API references to help you get the most out of aplil.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search documentation..."
                    className="w-full h-14 px-6 pr-12 bg-foreground/[0.03] border border-foreground/10 rounded-full focus:outline-none focus:border-foreground/20 transition-colors text-lg"
                  />
                  <svg className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Docs Section */}
        <section className="relative py-24 border-t border-foreground/10 bg-foreground/[0.02]">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-intore uppercase mb-12 tracking-tight">POPULAR DOCS</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {popularDocs.map((doc) => (
                  <a
                    key={doc.title}
                    href="#"
                    className="border border-foreground/10 p-6 bg-background hover:border-foreground/20 transition-all group"
                  >
                    <span className="text-xs font-intore uppercase tracking-wider text-muted-foreground mb-3 block">
                      {doc.category}
                    </span>
                    <h3 className="text-lg font-medium mb-2 group-hover:translate-x-1 transition-transform">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {doc.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Documentation Categories */}
        <section className="relative py-24">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-16 text-center">
                Browse by category
              </h2>
              <div className="grid md:grid-cols-2 gap-12">
                {categories.map((category) => (
                  <div key={category.title}>
                    <h3 className="text-2xl font-display mb-2">{category.title}</h3>
                    <p className="text-muted-foreground mb-6">
                      {category.description}
                    </p>
                    <ul className="space-y-3">
                      {category.articles.map((article) => (
                        <li key={article.title}>
                          <a
                            href="#"
                            className="flex items-center justify-between py-2 group hover:translate-x-1 transition-transform"
                          >
                            <span className="group-hover:text-foreground transition-colors">
                              {article.title}
                            </span>
                            <span className="text-xs font-mono text-muted-foreground">
                              {article.time}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="relative py-24 bg-foreground/[0.02] border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-16 text-center">
                More resources
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <a
                  href="/api-reference"
                  className="border border-foreground/10 p-8 bg-background hover:border-foreground/20 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium mb-3 group-hover:translate-x-1 transition-transform">
                    API Reference
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Complete REST API documentation with examples
                  </p>
                </a>
                <a
                  href="/sdk"
                  className="border border-foreground/10 p-8 bg-background hover:border-foreground/20 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium mb-3 group-hover:translate-x-1 transition-transform">
                    SDK & CLI
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Official SDKs and command-line tools
                  </p>
                </a>
                <a
                  href="/contact"
                  className="border border-foreground/10 p-8 bg-background hover:border-foreground/20 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium mb-3 group-hover:translate-x-1 transition-transform">
                    Support
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Get help from our support team
                  </p>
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
