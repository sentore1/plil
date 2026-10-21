import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const sdks = [
  {
    language: "JavaScript / TypeScript",
    install: "npm install @aplil/sdk",
    example: `import { Aplil } from '@aplil/sdk';

const aplil = new Aplil({
  apiKey: process.env.APLIL_API_KEY
});

// Create a project
const project = await aplil.projects.create({
  name: 'my-project',
  framework: 'next'
});`,
  },
  {
    language: "Python",
    install: "pip install aplil",
    example: `from aplil import Aplil

aplil = Aplil(api_key='YOUR_API_KEY')

# Create a project
project = aplil.projects.create(
    name='my-project',
    framework='flask'
)`,
  },
  {
    language: "Go",
    install: "go get github.com/aplil/go-sdk",
    example: `package main

import "github.com/aplil/go-sdk"

func main() {
    client := aplil.NewClient("YOUR_API_KEY")
    
    project, err := client.Projects.Create(&aplil.ProjectInput{
        Name: "my-project",
        Framework: "gin",
    })
}`,
  },
  {
    language: "Ruby",
    install: "gem install aplil",
    example: `require 'aplil'

aplil = Aplil::Client.new(api_key: 'YOUR_API_KEY')

# Create a project
project = aplil.projects.create(
  name: 'my-project',
  framework: 'rails'
)`,
  },
];

export default function SDKPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                SDK
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Official SDKs for
                <br />
                <span className="text-muted-foreground">your favorite languages</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Type-safe, well-documented SDKs to integrate aplil into your predictions.
              </p>
            </div>
          </div>
        </section>

        {/* SDKs Section */}
        <section className="relative py-24 border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto space-y-12">
              {sdks.map((sdk) => (
                <div key={sdk.language} className="border border-foreground/10 overflow-hidden">
                  <div className="p-6 bg-foreground/[0.02] border-b border-foreground/10">
                    <h3 className="text-2xl font-intore uppercase">{sdk.language}</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-6 border-r border-foreground/10">
                      <h4 className="text-sm font-intore uppercase text-muted-foreground mb-4">INSTALLATION</h4>
                      <div className="bg-[#2C2C2C] border border-foreground/10 p-4 font-mono text-sm text-background">
                        {sdk.install}
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-sm font-intore uppercase text-muted-foreground mb-4">EXAMPLE</h4>
                      <div className="bg-[#2C2C2C] border border-foreground/10 p-4 font-mono text-xs text-background overflow-x-auto">
                        <pre className="whitespace-pre">{sdk.example}</pre>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 bg-foreground text-background">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
                Need another language?
              </h2>
              <p className="text-xl text-background/70 mb-12 max-w-2xl mx-auto">
                We're always adding new SDKs. Let us know what you need.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium bg-background text-foreground rounded-full hover:bg-background/90 transition-colors"
              >
                Request an SDK
              </a>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
