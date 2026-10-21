import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const services = [
  { name: "API", status: "operational", uptime: "100%" },
  { name: "Dashboard", status: "operational", uptime: "100%" },
  { name: "Documentation", status: "operational", uptime: "99.9%" },
  { name: "CDN", status: "operational", uptime: "100%" },
  { name: "Predictions", status: "operational", uptime: "99.9%" },
  { name: "Build System", status: "operational", uptime: "99.8%" },
];

const incidents = [
  {
    date: "Jan 15, 2025",
    title: "Resolved - Increased API Latency",
    status: "resolved",
    description: "We experienced elevated API response times. The issue has been resolved.",
  },
  {
    date: "Jan 10, 2025",
    title: "Scheduled Maintenance - Database Upgrade",
    status: "completed",
    description: "Successfully completed scheduled database maintenance with no downtime.",
  },
];

export default function StatusPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-mono text-muted-foreground">LIVE STATUS</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                All Systems
                <br />
                <span className="text-green-600">Operational</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Current status of all aplil services and infrastructure.
              </p>
            </div>
          </div>
        </section>

        {/* Services Status Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-intore uppercase mb-8 tracking-tight">SERVICES</h2>
              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.name} className="border border-foreground/10 p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <span className="text-lg font-medium">{service.name}</span>
                      <span className="text-sm text-muted-foreground font-mono">
                        {service.uptime} uptime
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-sm text-green-600 font-intore uppercase">
                        {service.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Uptime Section */}
        <section className="relative py-24 bg-foreground/[0.02]">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-intore uppercase mb-8 tracking-tight">UPTIME</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border border-foreground/10 p-6 bg-background">
                  <p className="text-sm text-muted-foreground mb-2">Last 24 hours</p>
                  <p className="text-4xl font-display text-green-600">100%</p>
                </div>
                <div className="border border-foreground/10 p-6 bg-background">
                  <p className="text-sm text-muted-foreground mb-2">Last 30 days</p>
                  <p className="text-4xl font-display text-green-600">99.9%</p>
                </div>
                <div className="border border-foreground/10 p-6 bg-background">
                  <p className="text-sm text-muted-foreground mb-2">Last 90 days</p>
                  <p className="text-4xl font-display text-green-600">99.8%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Incidents Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-intore uppercase mb-8 tracking-tight">RECENT INCIDENTS</h2>
              <div className="space-y-6">
                {incidents.map((incident) => (
                  <div key={incident.title} className="border border-foreground/10 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm font-mono text-muted-foreground mb-2">{incident.date}</p>
                        <h3 className="text-lg font-medium">{incident.title}</h3>
                      </div>
                      <span className={`text-xs font-intore uppercase px-2 py-1 ${
                        incident.status === 'resolved' 
                          ? 'bg-green-500/10 text-green-600' 
                          : 'bg-blue-500/10 text-blue-600'
                      }`}>
                        {incident.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {incident.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Subscribe Section */}
        <section className="relative py-24 bg-foreground text-background">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
                Get status updates
              </h2>
              <p className="text-xl text-background/70 mb-12 max-w-2xl mx-auto">
                Subscribe to receive notifications about service interruptions and maintenance.
              </p>
              <a
                href="mailto:status@aplil.com?subject=Subscribe to status updates"
                className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium bg-background text-foreground rounded-full hover:bg-background/90 transition-colors"
              >
                Subscribe via email
              </a>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
