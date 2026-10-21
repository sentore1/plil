import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const contactMethods = [
  {
    category: "GENERAL",
    title: "General Inquiries",
    description: "Questions about aplil? We'd love to hear from you.",
    email: "hello@aplil.com",
    response: "We'll respond within 24 hours",
  },
  {
    category: "SALES",
    title: "Sales & Partnerships",
    description: "Interested in aplil for your team? Let's talk.",
    email: "sales@aplil.com",
    response: "Our team will reach out within 1 business day",
  },
  {
    category: "SUPPORT",
    title: "Technical Support",
    description: "Need help with your account or have a technical issue?",
    email: "support@aplil.com",
    response: "Priority support for paid plans",
  },
  {
    category: "PRESS",
    title: "Media & Press",
    description: "Press inquiries, media kits, and brand assets.",
    email: "press@aplil.com",
    response: "We'll get back to you shortly",
  },
];

const offices = [
  {
    city: "San Francisco",
    address: "123 Market Street, Suite 400",
    region: "San Francisco, CA 94103",
    type: "Headquarters",
  },
  {
    city: "New York",
    address: "456 Broadway, Floor 12",
    region: "New York, NY 10013",
    type: "Office",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                Contact
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Get in touch
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Have questions? We're here to help.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                {contactMethods.map((method) => (
                  <div
                    key={method.category}
                    className="border border-foreground/10 p-8 hover:border-foreground/20 transition-colors group"
                  >
                    <div className="mb-6">
                      <span className="text-xs font-intore uppercase tracking-wider text-muted-foreground mb-3 block">
                        {method.category}
                      </span>
                      <h3 className="text-2xl font-display mb-2">{method.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {method.description}
                      </p>
                    </div>
                    <a
                      href={`mailto:${method.email}`}
                      className="text-lg font-medium hover:text-foreground/70 transition-colors inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                    >
                      {method.email}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                    <p className="text-sm text-muted-foreground mt-4 font-mono">
                      {method.response}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Offices Section */}
        <section className="relative py-24 bg-foreground/[0.02]">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-16 text-center">
                Our offices
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {offices.map((office) => (
                  <div
                    key={office.city}
                    className="border border-foreground/10 p-8 bg-background"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-intore uppercase">{office.city}</h3>
                      <span className="text-xs font-mono text-muted-foreground px-2 py-1 border border-foreground/10">
                        {office.type}
                      </span>
                    </div>
                    <div className="space-y-1 text-muted-foreground">
                      <p>{office.address}</p>
                      <p>{office.region}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-12">
                Quick answers
              </h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-medium mb-3">What's your response time?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We aim to respond to all inquiries within 24 hours during business days. 
                    Priority support customers receive responses within 4 hours.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-3">Do you offer phone support?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Phone support is available for Enterprise customers. Contact sales@aplil.com 
                    to learn more about our Enterprise plans.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-3">Where can I find documentation?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Visit our <a href="/documentation" className="underline hover:text-foreground transition-colors">documentation center</a> for 
                    guides, tutorials, and API references.
                  </p>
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
                Prefer live chat?
              </h2>
              <p className="text-xl text-background/70 mb-12 max-w-2xl mx-auto">
                Sign in to your aplil account to access our live support chat, available 24/7.
              </p>
              <a
                href="#"
                className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium bg-background text-foreground rounded-full hover:bg-background/90 transition-colors"
              >
                Sign in to chat
              </a>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
