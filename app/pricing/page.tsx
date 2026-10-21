import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started and side projects",
    features: [
      "Up to 3 models",
      "100GB bandwidth/month",
      "Basic predictions",
      "Community support",
      "SSL certificates",
      "Automatic predictions",
    ],
    cta: "Start for free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "per month",
    description: "For professional developers and growing teams",
    features: [
      "Unlimited models",
      "1TB bandwidth/month",
      "Advanced predictions",
      "Priority support",
      "Team collaboration (up to 5)",
      "Custom domains",
      "Password protection",
      "Edge functions",
      "Preview predictions",
    ],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact sales",
    description: "For large teams with advanced requirements",
    features: [
      "Everything in Pro",
      "Unlimited team members",
      "Unlimited bandwidth",
      "Dedicated support",
      "99.99% SLA",
      "Advanced security",
      "SSO & SAML",
      "Custom contracts",
      "Volume discounts",
    ],
    cta: "Contact sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "Can I change plans later?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate your billing.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, American Express) and support invoicing for Enterprise customers.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! Pro plans come with a 14-day free trial. No credit card required to get started.",
  },
  {
    question: "What's your refund policy?",
    answer: "We offer a 30-day money-back guarantee on all paid plans. If you're not satisfied, we'll issue a full refund.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                Pricing
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Simple pricing,
                <br />
                <span className="text-muted-foreground">powerful foresight</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Start free, foresee as you grow. No hidden fees or surprises.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8">
                {plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`border ${
                      plan.popular 
                        ? "border-foreground/30 bg-foreground/[0.02]" 
                        : "border-foreground/10"
                    } p-8 relative flex flex-col`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <span className="px-3 py-1 bg-foreground text-background text-xs font-intore uppercase tracking-wider">
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="mb-8">
                      <h3 className="text-2xl font-intore uppercase mb-2">{plan.name}</h3>
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-5xl font-display">{plan.price}</span>
                        <span className="text-sm text-muted-foreground">/ {plan.period}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    <ul className="space-y-4 mb-8 flex-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-foreground/50 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      className={`w-full h-11 text-sm font-medium rounded-full transition-colors ${
                        plan.popular
                          ? "bg-foreground text-background hover:bg-foreground/90"
                          : "border border-foreground/20 hover:bg-foreground/5"
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Comparison */}
        <section className="relative py-24 bg-foreground/[0.02]">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-4">
                All plans include
              </h2>
              <p className="text-xl text-muted-foreground">
                Essential features to predict and act faster
              </p>
            </div>
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  "Automatic HTTPS",
                  "Git integration",
                  "Instant rollbacks",
                  "Preview predictions",
                  "Environment variables",
                  "Build optimizations",
                  "CDN & edge network",
                  "DDoS protection",
                  "99.9% uptime guarantee",
                ].map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-foreground/50 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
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
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-12 text-center">
                Frequently asked questions
              </h2>
              <div className="space-y-8">
                {faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="text-xl font-medium mb-3">{faq.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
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
                Need a custom plan?
              </h2>
              <p className="text-xl text-background/70 mb-12 max-w-2xl mx-auto">
                We offer custom solutions for large organizations with specific requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium bg-background text-foreground rounded-full hover:bg-background/90 transition-colors"
                >
                  Contact sales
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium border border-background/20 rounded-full hover:bg-background/10 transition-colors"
                >
                  Schedule a demo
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
