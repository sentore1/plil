"use client";

import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";

const footerLinks = {
  Product: [
    { name: "Features", href: "/#features" },
    { name: "How it works", href: "/#how-it-works" },
    { name: "Pricing", href: "/pricing" },
    { name: "Integrations", href: "/integrations" },
  ],
  Developers: [
    { name: "Documentation", href: "/documentation" },
    { name: "API Reference", href: "/api-reference" },
    { name: "SDK", href: "/sdk" },
    { name: "Status", href: "/status" },
  ],
  Company: [
    { name: "About", href: "/about" },
    { name: "Careers", href: "/careers", badge: "Hiring" },
    { name: "Contact", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
    { name: "Security", href: "/#security" },
  ],
};

const socialLinks = [
  { name: "LinkedIn", href: "#" },
];

export function FooterSection() {
  const pathname = usePathname();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If it's a hash link and we're not on the homepage
    if (href.startsWith('/#') && pathname !== '/') {
      e.preventDefault();
      window.location.href = href;
    }
  };

  return (
    <footer className="relative border-t border-foreground/10">
      
      <div className="relative z-10 w-full px-3 lg:px-4">
        {/* Main Footer */}
        <div className="py-16 lg:py-24">
          <div className="flex flex-col md:flex-row justify-between gap-12">
            {/* Brand Column */}
            <div className="md:w-64 shrink-0">
              <a href="/" className="inline-flex items-center gap-2 mb-6">
                <span className="text-2xl font-semibold" style={{ fontFamily: 'var(--font-comfortaa)' }}>aplil</span>
              </a>

              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-xs font-intore uppercase font-bold">
                The AI for teams who foresee. Predict, anticipate, and act with unprecedented velocity.
              </p>
            </div>

            {/* Right side: 2×2 link grid + social links below */}
            <div className="flex flex-col gap-12">
              {/* 2×2 link grid */}
              <div className="grid grid-cols-2 gap-x-16 gap-y-12">
                {["Company", "Legal", "Product", "Developers"].map((title) => (
                  <div key={title}>
                    <h3 className="text-sm font-medium mb-6">{title}</h3>
                    <ul className="space-y-4">
                      {footerLinks[title as keyof typeof footerLinks].map((link) => (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, link.href)}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                          >
                            {link.name}
                            {"badge" in link && link.badge && (
                              <span className="text-xs px-2 py-0.5 bg-foreground text-background rounded-full">
                                {link.badge}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Social Links — below the grid */}
              <div className="flex gap-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            2025 aplil. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <p className="text-sm font-intore uppercase font-bold text-muted-foreground">
              2025 aplil. All rights reserved.
            </p>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-muted-foreground" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
