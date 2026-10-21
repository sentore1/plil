import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                About Us
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Building the future
                <br />
                <span className="text-muted-foreground">of development</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                We're on a mission to empower teams to ship faster, build better, 
                and scale effortlessly with the modern development platform.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-8">
                    Our story
                  </h2>
                  <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                    <p>
                      aplil was founded in 2024 by a team of developers who were frustrated 
                      with the complexity of modern development workflows.
                    </p>
                    <p>
                      We believed there had to be a better way—a platform that combined 
                      powerful features with simplicity, speed with reliability, and 
                      innovation with stability.
                    </p>
                    <p>
                      Today, thousands of teams around the world use aplil to build, 
                      deploy, and scale their applications with unprecedented velocity.
                    </p>
                  </div>
                </div>
                <div className="relative h-96 bg-foreground/[0.03] border border-foreground/10 flex items-center justify-center">
                  <span className="text-6xl font-intore uppercase text-foreground/10">APLIL</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="relative py-24 bg-foreground/[0.02]">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-16 text-center">
                Our values
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="border border-foreground/10 p-8 bg-background">
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-display mb-4">Ship Fast</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Speed is everything. We build tools that help teams move from idea 
                    to production in minutes, not days.
                  </p>
                </div>
                <div className="border border-foreground/10 p-8 bg-background">
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-display mb-4">Security First</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Trust is non-negotiable. Enterprise-grade security is built into 
                    every layer of our platform.
                  </p>
                </div>
                <div className="border border-foreground/10 p-8 bg-background">
                  <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-display mb-4">Developer Experience</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Great tools should feel invisible. We obsess over every detail 
                    of the developer experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl lg:text-5xl font-display mb-2">2024</div>
                  <div className="text-sm text-muted-foreground">Founded</div>
                </div>
                <div>
                  <div className="text-4xl lg:text-5xl font-display mb-2">10K+</div>
                  <div className="text-sm text-muted-foreground">Teams</div>
                </div>
                <div>
                  <div className="text-4xl lg:text-5xl font-display mb-2">17</div>
                  <div className="text-sm text-muted-foreground">Data centers</div>
                </div>
                <div>
                  <div className="text-4xl lg:text-5xl font-display mb-2">99.99%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 bg-foreground text-background">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
                Join us on our mission
              </h2>
              <p className="text-xl text-background/70 mb-12 max-w-2xl mx-auto">
                We're always looking for talented people to help us build the future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/careers"
                  className="inline-flex items-center justify-center px-6 h-11 text-sm font-medium bg-background text-foreground rounded-full hover:bg-background/90 transition-colors"
                >
                  View open positions
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 h-11 text-sm font-medium border border-background/20 rounded-full hover:bg-background/10 transition-colors"
                >
                  Get in touch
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
