import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const openPositions = [
  {
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "San Francisco / Remote",
    type: "Full-time",
  },
  {
    title: "Developer Advocate",
    department: "Developer Relations",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Head of Marketing",
    department: "Marketing",
    location: "New York / Remote",
    type: "Full-time",
  },
];

const benefits = [
  {
    title: "Competitive Salary",
    description: "Top-of-market compensation with equity options",
  },
  {
    title: "Health & Wellness",
    description: "Comprehensive health, dental, and vision coverage",
  },
  {
    title: "Remote First",
    description: "Work from anywhere with flexible hours",
  },
  {
    title: "Learning Budget",
    description: "$3,000 annual budget for courses and conferences",
  },
  {
    title: "Unlimited PTO",
    description: "Take the time you need to recharge",
  },
  {
    title: "Latest Equipment",
    description: "MacBook Pro, monitor, and accessories of your choice",
  },
];

export default function CareersPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="px-3 py-1.5 bg-foreground text-background text-xs font-intore uppercase tracking-wider rounded-full">
                  We're Hiring
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Build the future
                <br />
                <span className="text-muted-foreground">with us</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Join a team of passionate builders creating the platform for teams who ship.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-16 text-center">
                Why aplil?
              </h2>
              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-intore uppercase mb-4 tracking-tight">IMPACT</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Work on products used by thousands of teams worldwide. Every line of code 
                    you write has real impact on how teams build and ship software.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-intore uppercase mb-4 tracking-tight">GROWTH</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Learn from the best. We invest heavily in your growth with mentorship, 
                    learning budgets, and opportunities to work on cutting-edge technologies.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-intore uppercase mb-4 tracking-tight">CULTURE</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Be yourself. We're building a diverse, inclusive team where everyone can 
                    do their best work and feel valued.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="relative py-24 bg-foreground/[0.02]">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-16 text-center">
                Benefits & Perks
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="border border-foreground/10 p-6 bg-background">
                    <h3 className="text-lg font-medium mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-4">
                Open positions
              </h2>
              <p className="text-xl text-muted-foreground mb-12">
                {openPositions.length} openings across our teams
              </p>
              <div className="space-y-4">
                {openPositions.map((position) => (
                  <a
                    key={position.title}
                    href={`/careers/${position.title.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block border border-foreground/10 p-6 hover:border-foreground/20 hover:bg-foreground/[0.02] transition-all group"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-medium mb-2 group-hover:translate-x-1 transition-transform">
                          {position.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                          <span className="font-mono">{position.department}</span>
                          <span>·</span>
                          <span>{position.location}</span>
                          <span>·</span>
                          <span>{position.type}</span>
                        </div>
                      </div>
                      <div className="text-sm font-mono text-muted-foreground group-hover:text-foreground transition-colors">
                        View role →
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 bg-foreground text-background">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
                Don't see a fit?
              </h2>
              <p className="text-xl text-background/70 mb-12 max-w-2xl mx-auto">
                We're always looking for talented people. Send us your resume and tell us 
                what you're passionate about.
              </p>
              <a
                href="mailto:careers@aplil.com"
                className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium bg-background text-foreground rounded-full hover:bg-background/90 transition-colors"
              >
                careers@aplil.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
