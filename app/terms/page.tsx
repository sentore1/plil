import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const sections = [
  {
    title: "AGREEMENT TO TERMS",
    content: [
      "By accessing or using aplil's platform and services, you agree to be bound by these Terms of Service and all applicable laws and regulations.",
      "If you do not agree with any of these terms, you are prohibited from using or accessing this site and our services. The materials and services contained in this platform are protected by applicable copyright and trademark law.",
    ],
  },
  {
    title: "USE LICENSE",
    content: [
      "Permission is granted to temporarily use aplil for personal or commercial purposes subject to the following restrictions:",
      "• You may not modify or copy the materials except as necessary for normal use",
      "• You may not use the materials for any commercial purpose without a valid subscription",
      "• You may not attempt to decompile or reverse engineer any software contained on aplil's platform",
      "• You may not remove any copyright or proprietary notations from the materials",
      "• You may not transfer the materials to another person or 'mirror' the materials on any other server",
      "This license shall automatically terminate if you violate any of these restrictions and may be terminated by aplil at any time.",
    ],
  },
  {
    title: "ACCEPTABLE USE",
    content: [
      "You agree to use aplil's services only for lawful purposes. You are prohibited from:",
      "• Uploading or transmitting malicious code, viruses, or any harmful software",
      "• Attempting to gain unauthorized access to any systems or networks",
      "• Using the platform to violate any applicable laws or regulations",
      "• Infringing on intellectual property rights of others",
      "• Engaging in any activity that disrupts or interferes with the services",
      "• Using the services to send spam, phishing attempts, or other fraudulent communications",
      "Violation of these terms may result in immediate termination of your account.",
    ],
  },
  {
    title: "ACCOUNT RESPONSIBILITY",
    content: [
      "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
      "You agree to immediately notify aplil of any unauthorized use of your account or any other breach of security. We cannot and will not be liable for any loss or damage arising from your failure to comply with this security obligation.",
    ],
  },
  {
    title: "SERVICE AVAILABILITY",
    content: [
      "While we strive to provide 99.99% uptime, aplil reserves the right to modify, suspend, or discontinue any aspect of the service at any time, with or without notice.",
      "We do not guarantee that the service will be uninterrupted, timely, secure, or error-free. Scheduled maintenance will be announced in advance when possible.",
    ],
  },
  {
    title: "PAYMENT AND BILLING",
    content: [
      "Subscription fees are billed in advance on a monthly or annual basis and are non-refundable except as required by law.",
      "We reserve the right to change our pricing with 30 days' notice. Your continued use of the service after a price change constitutes acceptance of the new pricing.",
      "Failure to pay may result in suspension or termination of your account. You are responsible for all applicable taxes.",
    ],
  },
  {
    title: "INTELLECTUAL PROPERTY",
    content: [
      "You retain all rights to your content and data stored on aplil's platform. By using our services, you grant aplil a license to host, store, and process your content solely for the purpose of providing the services.",
      "All aplil trademarks, logos, and service marks are the property of aplil. You may not use these without our prior written consent.",
    ],
  },
  {
    title: "DISCLAIMER OF WARRANTIES",
    content: [
      "The services are provided 'as is' without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement.",
      "aplil does not warrant that the services will meet your requirements or that operation will be uninterrupted or error-free.",
    ],
  },
  {
    title: "LIMITATION OF LIABILITY",
    content: [
      "In no event shall aplil be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.",
      "Our total liability shall not exceed the amount you paid us in the 12 months prior to the event giving rise to liability.",
    ],
  },
  {
    title: "CHANGES TO TERMS",
    content: [
      "We reserve the right to modify these terms at any time. We will notify users of material changes via email or through the platform.",
      "Your continued use of the service after changes are posted constitutes acceptance of the modified terms.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden border-b border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                Legal
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Terms of Service
              </h1>
              <p className="text-xl text-muted-foreground mb-4">
                Last updated: January 2025
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Please read these terms carefully before using aplil's platform and services.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="relative py-24">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto space-y-16">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-2xl font-intore uppercase mb-6 tracking-tight">
                    {section.title}
                  </h2>
                  <div className="space-y-4">
                    {section.content.map((paragraph, idx) => (
                      <p key={idx} className="text-muted-foreground leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="relative py-24 bg-foreground/[0.02] border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-8">
                Questions about these terms?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Contact our legal team at{" "}
                <a href="mailto:legal@aplil.com" className="underline hover:text-foreground transition-colors">
                  legal@aplil.com
                </a>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 h-11 text-sm font-medium border border-foreground/20 rounded-full hover:bg-foreground/5 transition-colors"
                >
                  Contact us
                </a>
                <a
                  href="/privacy"
                  className="inline-flex items-center justify-center px-8 h-11 text-sm font-medium border border-foreground/20 rounded-full hover:bg-foreground/5 transition-colors"
                >
                  View Privacy Policy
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
