import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const endpointCategories = [
  {
    name: "PROJECTS",
    endpoints: [
      {
        method: "GET",
        path: "/projects",
        description: "List all projects in your account",
        params: "?page=1&limit=20&sort=created_at",
      },
      {
        method: "POST",
        path: "/projects",
        description: "Create a new project",
        body: { name: "string", description: "string", framework: "string" },
      },
      {
        method: "GET",
        path: "/projects/:id",
        description: "Get detailed information about a specific project",
        params: "",
      },
      {
        method: "PATCH",
        path: "/projects/:id",
        description: "Update project settings and configuration",
        body: { name: "string", description: "string", settings: "object" },
      },
      {
        method: "DELETE",
        path: "/projects/:id",
        description: "Permanently delete a project and all its data",
        params: "",
      },
    ],
  },
  {
    name: "DEPLOYMENTS",
    endpoints: [
      {
        method: "GET",
        path: "/deployments",
        description: "List all deployments across your projects",
        params: "?project_id=xxx&status=success&limit=50",
      },
      {
        method: "POST",
        path: "/deployments",
        description: "Trigger a new deployment",
        body: { project_id: "string", branch: "string", environment: "string" },
      },
      {
        method: "GET",
        path: "/deployments/:id",
        description: "Get deployment status and logs",
        params: "",
      },
      {
        method: "POST",
        path: "/deployments/:id/rollback",
        description: "Rollback to a previous deployment",
        body: {},
      },
      {
        method: "DELETE",
        path: "/deployments/:id",
        description: "Cancel an in-progress deployment",
        params: "",
      },
    ],
  },
  {
    name: "DOMAINS",
    endpoints: [
      {
        method: "GET",
        path: "/domains",
        description: "List all custom domains",
        params: "?project_id=xxx&verified=true",
      },
      {
        method: "POST",
        path: "/domains",
        description: "Add a custom domain to your project",
        body: { domain: "string", project_id: "string" },
      },
      {
        method: "GET",
        path: "/domains/:id",
        description: "Get domain configuration and verification status",
        params: "",
      },
      {
        method: "DELETE",
        path: "/domains/:id",
        description: "Remove a custom domain",
        params: "",
      },
    ],
  },
  {
    name: "ENVIRONMENT VARIABLES",
    endpoints: [
      {
        method: "GET",
        path: "/projects/:id/env",
        description: "List environment variables for a project",
        params: "?environment=production",
      },
      {
        method: "POST",
        path: "/projects/:id/env",
        description: "Create or update environment variables",
        body: { key: "string", value: "string", environment: "string[]" },
      },
      {
        method: "DELETE",
        path: "/projects/:id/env/:key",
        description: "Delete an environment variable",
        params: "",
      },
    ],
  },
  {
    name: "LOGS",
    endpoints: [
      {
        method: "GET",
        path: "/logs",
        description: "Retrieve application logs",
        params: "?project_id=xxx&since=1h&level=error",
      },
      {
        method: "GET",
        path: "/logs/stream",
        description: "Stream real-time logs via WebSocket",
        params: "?deployment_id=xxx",
      },
    ],
  },
  {
    name: "TEAMS",
    endpoints: [
      {
        method: "GET",
        path: "/teams",
        description: "List all teams you belong to",
        params: "",
      },
      {
        method: "POST",
        path: "/teams",
        description: "Create a new team",
        body: { name: "string", slug: "string" },
      },
      {
        method: "GET",
        path: "/teams/:id/members",
        description: "List team members and their roles",
        params: "",
      },
      {
        method: "POST",
        path: "/teams/:id/members",
        description: "Invite a new team member",
        body: { email: "string", role: "admin | member | viewer" },
      },
      {
        method: "DELETE",
        path: "/teams/:id/members/:user_id",
        description: "Remove a team member",
        params: "",
      },
    ],
  },
  {
    name: "ANALYTICS",
    endpoints: [
      {
        method: "GET",
        path: "/analytics/traffic",
        description: "Get traffic analytics for your projects",
        params: "?project_id=xxx&from=2025-01-01&to=2025-01-31",
      },
      {
        method: "GET",
        path: "/analytics/performance",
        description: "Get performance metrics and response times",
        params: "?project_id=xxx&period=7d",
      },
      {
        method: "GET",
        path: "/analytics/errors",
        description: "Get error rates and types",
        params: "?project_id=xxx&group_by=status_code",
      },
    ],
  },
  {
    name: "WEBHOOKS",
    endpoints: [
      {
        method: "GET",
        path: "/webhooks",
        description: "List all configured webhooks",
        params: "?project_id=xxx",
      },
      {
        method: "POST",
        path: "/webhooks",
        description: "Create a new webhook endpoint",
        body: { url: "string", events: "string[]", project_id: "string" },
      },
      {
        method: "DELETE",
        path: "/webhooks/:id",
        description: "Delete a webhook",
        params: "",
      },
    ],
  },
];

const codeExamples = {
  listProjects: `# List all projects
curl https://api.aplil.com/v1/projects \\
  -H "Authorization: Bearer aplil_sk_xxxxxxxxxxxxx" \\
  -H "Content-Type: application/json"`,
  
  createProject: `# Create a new project
curl -X POST https://api.aplil.com/v1/projects \\
  -H "Authorization: Bearer aplil_sk_xxxxxxxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "my-awesome-app",
    "description": "Production application",
    "framework": "nextjs"
  }'`,
  
  createDeployment: `# Trigger a deployment
curl -X POST https://api.aplil.com/v1/deployments \\
  -H "Authorization: Bearer aplil_sk_xxxxxxxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "project_id": "prj_xxxxxxxxxxxxx",
    "branch": "main",
    "environment": "production"
  }'`,
};

export default function APIReferencePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                API Reference
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                Predict with our
                <br />
                <span className="text-muted-foreground">REST API</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Complete API documentation for the aplil prediction.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Start Section */}
        <section className="relative py-24 border-t border-foreground/10 bg-foreground/[0.02]">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-intore uppercase mb-8 tracking-tight">QUICK START</h2>
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-display mb-4">Base URL</h3>
                  <div className="bg-foreground/[0.03] border border-foreground/10 p-4 font-mono text-sm mb-6 overflow-x-auto">
                    https://api.aplil.com/v1
                  </div>
                  
                  <h3 className="text-xl font-display mb-4">Authentication</h3>
                  <p className="text-muted-foreground mb-4">
                    All API requests require authentication using a Bearer token in the Authorization header.
                  </p>
                  <div className="bg-foreground/[0.03] border border-foreground/10 p-4 font-mono text-sm mb-6 overflow-x-auto">
                    Authorization: Bearer aplil_sk_xxxxxxxxxxxxx
                  </div>
                  
                  <h3 className="text-xl font-display mb-4">Response Format</h3>
                  <p className="text-muted-foreground mb-4">
                    All responses are returned in JSON format with appropriate HTTP status codes.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-green-600">200</span>
                      <span className="text-muted-foreground">Success</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-blue-600">201</span>
                      <span className="text-muted-foreground">Created</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-yellow-600">400</span>
                      <span className="text-muted-foreground">Bad Request</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-red-600">401</span>
                      <span className="text-muted-foreground">Unauthorized</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-red-600">429</span>
                      <span className="text-muted-foreground">Rate Limited</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-display mb-4">Example Request</h3>
                  <div className="bg-[#1a1a1a] border border-foreground/10 p-4 font-mono text-xs text-white overflow-x-auto rounded-lg">
                    <pre className="whitespace-pre">{codeExamples.listProjects}</pre>
                  </div>
                  
                  <h3 className="text-xl font-display mb-4 mt-6">Example Response</h3>
                  <div className="bg-[#1a1a1a] border border-foreground/10 p-4 font-mono text-xs text-white overflow-x-auto rounded-lg">
                    <pre className="whitespace-pre">{`{
  "data": [
    {
      "id": "prj_xxxxxxxxxxxxx",
      "name": "my-app",
      "created_at": "2025-01-15T10:30:00Z",
      "status": "active"
    }
  ],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 20
  }
}`}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Endpoints Section */}
        <section className="relative py-24">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-12">
                <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-4">
                  API Endpoints
                </h2>
                <p className="text-lg text-muted-foreground">
                  Complete reference for all available API endpoints organized by resource type.
                </p>
              </div>
              
              <div className="space-y-16">
                {endpointCategories.map((category) => (
                  <div key={category.name}>
                    <h3 className="text-2xl font-intore uppercase mb-6 tracking-tight">
                      {category.name}
                    </h3>
                    <div className="space-y-3">
                      {category.endpoints.map((endpoint, idx) => (
                        <div
                          key={`${endpoint.method}-${endpoint.path}-${idx}`}
                          className="border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/[0.02] transition-all group rounded-lg overflow-hidden"
                        >
                          <div className="p-6">
                            <div className="flex flex-col lg:flex-row lg:items-start gap-4 mb-3">
                              <span className={`inline-flex items-center justify-center px-3 py-1 font-intore uppercase text-xs tracking-wider shrink-0 ${
                                endpoint.method === 'GET' 
                                  ? 'bg-green-500/10 text-green-600' 
                                  : endpoint.method === 'POST'
                                  ? 'bg-blue-500/10 text-blue-600'
                                  : endpoint.method === 'PATCH'
                                  ? 'bg-yellow-500/10 text-yellow-600'
                                  : 'bg-red-500/10 text-red-600'
                              }`}>
                                {endpoint.method}
                              </span>
                              <code className="font-mono text-sm flex-1 break-all">{endpoint.path}</code>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {endpoint.description}
                            </p>
                            {endpoint.params && (
                              <div className="mt-3">
                                <span className="text-xs text-muted-foreground font-mono">
                                  Query params: {endpoint.params}
                                </span>
                              </div>
                            )}
                            {endpoint.body && (
                              <div className="mt-3 bg-foreground/[0.03] border border-foreground/10 p-3 rounded">
                                <span className="text-xs text-muted-foreground block mb-2">Request body:</span>
                                <code className="text-xs font-mono">{JSON.stringify(endpoint.body, null, 2)}</code>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Rate Limits Section */}
        <section className="relative py-24 bg-foreground/[0.02] border-t border-foreground/10">
          <div className="w-full px-3 lg:px-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-12">
                <h2 className="text-3xl font-display tracking-tight mb-4">
                  Rate Limits
                </h2>
                <p className="text-muted-foreground">
                  API rate limits vary by plan. All requests return rate limit headers.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="border border-foreground/10 p-8 bg-background rounded-lg">
                  <h3 className="text-lg font-intore uppercase mb-3 tracking-tight">FREE</h3>
                  <p className="text-4xl font-display mb-2">1,000</p>
                  <p className="text-sm text-muted-foreground mb-4">requests per hour</p>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div>• 60 requests per minute</div>
                    <div>• 24,000 daily limit</div>
                    <div>• Burst: 100 requests</div>
                  </div>
                </div>
                <div className="border-2 border-foreground/30 p-8 bg-background rounded-lg relative">
                  <div className="absolute -top-3 left-6 bg-foreground text-background px-3 py-1 text-xs font-intore uppercase">
                    Most Popular
                  </div>
                  <h3 className="text-lg font-intore uppercase mb-3 tracking-tight">PRO</h3>
                  <p className="text-4xl font-display mb-2">50,000</p>
                  <p className="text-sm text-muted-foreground mb-4">requests per hour</p>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div>• 1,000 requests per minute</div>
                    <div>• 1.2M daily limit</div>
                    <div>• Burst: 5,000 requests</div>
                  </div>
                </div>
                <div className="border border-foreground/10 p-8 bg-background rounded-lg">
                  <h3 className="text-lg font-intore uppercase mb-3 tracking-tight">ENTERPRISE</h3>
                  <p className="text-4xl font-display mb-2">Custom</p>
                  <p className="text-sm text-muted-foreground mb-4">unlimited</p>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div>• Custom rate limits</div>
                    <div>• Dedicated infrastructure</div>
                    <div>• SLA guarantees</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-background border border-foreground/10 p-6 rounded-lg">
                <h3 className="text-lg font-display mb-4">Rate Limit Headers</h3>
                <div className="space-y-2 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">X-RateLimit-Limit:</span>
                    <span>1000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">X-RateLimit-Remaining:</span>
                    <span>847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">X-RateLimit-Reset:</span>
                    <span>1642521600</span>
                  </div>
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
                Need help?
              </h2>
              <p className="text-xl text-background/70 mb-12 max-w-2xl mx-auto">
                Check out our documentation or reach out to our support team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/documentation"
                  className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium bg-background text-foreground rounded-full hover:bg-background/90 transition-colors"
                >
                  View documentation
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 h-12 text-sm font-medium border border-background/20 rounded-full hover:bg-background/10 transition-colors"
                >
                  Contact support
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
