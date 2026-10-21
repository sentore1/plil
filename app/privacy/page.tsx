import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const sections = [
  {
    title: "INTRODUCTION",
    content: [
      "At aplil, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services.",
      "By using aplil, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.",
    ],
  },
  {
    title: "INFORMATION WE COLLECT",
    content: [
      "We collect several types of information from and about users of our services, including:",
      "• Personal Information: Name, email address, phone number, and billing information",
      "• Account Information: Username, password, and profile data",
      "• Usage Data: Information about how you use our services, including API calls, deployments, and feature usage",
      "• Technical Data: IP address, browser type, device information, and operating system",
      "• Project Data: Source code, configuration files, and prediction artifacts you choose to store on our platform",
    ],
  },
  {
    title: "HOW WE USE YOUR INFORMATION",
    content: [
      "We use the information we collect to:",
      "• Provide, maintain, and improve our services",
      "• Process transactions and send related information",
      "• Send technical notices, updates, and security alerts",
      "• Respond to your comments, questions, and customer service requests",
      "• Monitor and analyze trends, usage, and activities",
      "• Detect, prevent, and address technical issues and fraud",
      "• Personalize and improve your experience",
    ],
  },
  {
    title: "DATA SECURITY",
    content: [
      "We implement industry-standard security measures to protect your information:",
      "• End-to-end encryption (AES-256) for data at rest",
      "• TLS 1.3 encryption for data in transit",
      "• Regular security audits and penetration testing",
      "• SOC 2 Type II compliance",
      "• Role-based access controls and multi-factor authentication",
      "While we strive to protect your information, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.",
    ],
  },
  {
    title: "DATA RETENTION",
    content: [
      "We retain your information for as long as your account is active or as needed to provide you services. You may request deletion of your account and associated data at any time.",
      "After account deletion, we retain certain information for legal and compliance purposes, typically for a period of 90 days, unless a longer retention period is required by law.",
    ],
  },
  {
    title: "YOUR RIGHTS",
    content: [
      "Depending on your location, you may have certain rights regarding your personal information:",
      "• Access: Request access to your personal information",
      "• Correction: Request correction of inaccurate data",
      "• Deletion: Request deletion of your personal information",
      "• Portability: Request a copy of your data in a structured format",
      "• Objection: Object to certain processing of your data",
      "To exercise these rights, contact us at privacy@aplil.com",
    ],
  },
  {
    title: "CHANGES TO THIS POLICY",
    content: [
      "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the 'Last updated' date.",
      "You are advised to review this Privacy Policy periodically for any changes. Changes are effective when posted on this page.",
    ],
  },
];

export default function PrivacyPage() {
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
                Privacy Policy
              </h1>
              <p className="text-xl text-muted-foreground mb-4">
                Last updated: January 2025
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                This policy describes how aplil collects, uses, and protects your personal information.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="relative py-24">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto space-y-16">
              {sections.map((section, index) => (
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
                Questions about privacy?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Contact our privacy team at{" "}
                <a href="mailto:privacy@aplil.com" className="underline hover:text-foreground transition-colors">
                  privacy@aplil.com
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
                  href="/terms"
                  className="inline-flex items-center justify-center px-8 h-11 text-sm font-medium border border-foreground/20 rounded-full hover:bg-foreground/5 transition-colors"
                >
                  View Terms of Service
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
