export function CleaHubArchitectureSvg() {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 420"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-labelledby="cleahub-arch-title cleahub-arch-desc"
        >
          <title id="cleahub-arch-title">CleaHub Multi-Tenant System Architecture</title>
          <desc id="cleahub-arch-desc">
            Diagram showing CleaHub React 18 PWA frontend communicating via JWT and X-Tenant-Slug headers with the Django REST Framework backend modules (core, ai_assistant, mcp_server), double-entry ledger, and external MCP/Gemini integrations.
          </desc>

          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" className="text-muted-foreground" />
            </marker>
          </defs>

          {/* Column 1: Clients */}
          <rect x="20" y="36" width="210" height="145" rx="12" className="fill-muted/50 stroke-border" strokeWidth="1.5" />
          <text x="36" y="64" className="fill-primary font-mono text-[11px] font-semibold">CLIENT LAYER</text>
          <text x="36" y="88" className="fill-foreground text-[14px] font-semibold">React 18 + Vite PWA</text>
          <text x="36" y="110" className="fill-muted-foreground text-[11px]">• Public Storefront & Checkout</text>
          <text x="36" y="128" className="fill-muted-foreground text-[11px]">• Repairs, Retail/POS, Boda UI</text>
          <text x="36" y="146" className="fill-muted-foreground text-[11px]">• AuthProvider & TenantProvider</text>
          <text x="36" y="164" className="fill-muted-foreground text-[11px]">• Lazy-loaded feature modules</text>

          <rect x="20" y="220" width="210" height="120" rx="12" className="fill-muted/50 stroke-border" strokeWidth="1.5" />
          <text x="36" y="248" className="fill-primary font-mono text-[11px] font-semibold">EXTERNAL AI CLIENTS</text>
          <text x="36" y="272" className="fill-foreground text-[14px] font-semibold">MCP Consumers</text>
          <text x="36" y="294" className="fill-muted-foreground text-[11px]">• Streamable HTTP (/api/mcp/)</text>
          <text x="36" y="312" className="fill-muted-foreground text-[11px]">• Scoped McpApiKey auth</text>
          <text x="36" y="330" className="fill-muted-foreground text-[11px]">• Audited tool calls</text>

          {/* Column 2: Django Backend */}
          <rect x="300" y="20" width="320" height="360" rx="14" className="fill-accent/40 stroke-primary/40" strokeWidth="1.5" />
          <text x="320" y="48" className="fill-primary font-mono text-[11px] font-semibold">DJANGO REST FRAMEWORK BACKEND</text>

          <rect x="320" y="64" width="280" height="118" rx="10" className="fill-card stroke-border" strokeWidth="1.2" />
          <text x="336" y="88" className="fill-foreground text-[13px] font-semibold">core — Multi-Tenant Operations</text>
          <text x="336" y="108" className="fill-muted-foreground text-[11px]">• SimpleJWT + RBAC (UserRole)</text>
          <text x="336" y="126" className="fill-muted-foreground text-[11px]">• Tenant feature flags (Repairs / Retail / Boda)</text>
          <text x="336" y="144" className="fill-muted-foreground text-[11px]">• Double-entry LedgerAccount & Transactions</text>
          <text x="336" y="162" className="fill-muted-foreground text-[11px]">• Immutable AuditLog & Analytics</text>

          <rect x="320" y="198" width="280" height="74" rx="10" className="fill-card stroke-border" strokeWidth="1.2" />
          <text x="336" y="222" className="fill-foreground text-[13px] font-semibold">ai_assistant — Web Orchestrator</text>
          <text x="336" y="242" className="fill-muted-foreground text-[11px]">• Conversations, sanitization & throttling</text>
          <text x="336" y="260" className="fill-muted-foreground text-[11px]">• AIToolExecution tracking + Gemini provider</text>

          <rect x="320" y="288" width="280" height="74" rx="10" className="fill-card stroke-border" strokeWidth="1.2" />
          <text x="336" y="312" className="fill-foreground text-[13px] font-semibold">mcp_server — Streamable HTTP Gateway</text>
          <text x="336" y="332" className="fill-muted-foreground text-[11px]">• cleahub_tools.py domain tools</text>
          <text x="336" y="350" className="fill-muted-foreground text-[11px]">• McpApiKey + McpExternalAuditLog</text>

          {/* Column 3: Data & Infra */}
          <rect x="690" y="50" width="210" height="120" rx="12" className="fill-muted/50 stroke-border" strokeWidth="1.5" />
          <text x="706" y="78" className="fill-primary font-mono text-[11px] font-semibold">DATA & TENANT ISOLATION</text>
          <text x="706" y="102" className="fill-foreground text-[14px] font-semibold">Relational Database</text>
          <text x="706" y="124" className="fill-muted-foreground text-[11px]">• Tenant-scoped ORM queries</text>
          <text x="706" y="142" className="fill-muted-foreground text-[11px]">• Double-entry finance tables</text>
          <text x="706" y="160" className="fill-muted-foreground text-[11px]">• Audit & AI execution logs</text>

          <rect x="690" y="200" width="210" height="145" rx="12" className="fill-muted/50 stroke-border" strokeWidth="1.5" />
          <text x="706" y="228" className="fill-primary font-mono text-[11px] font-semibold">AI & DEPLOYMENT</text>
          <text x="706" y="252" className="fill-foreground text-[14px] font-semibold">Gemini API & cPanel</text>
          <text x="706" y="274" className="fill-muted-foreground text-[11px]">• Gemini LLM provider</text>
          <text x="706" y="292" className="fill-muted-foreground text-[11px]">• SFTP / Phusion Passenger</text>
          <text x="706" y="310" className="fill-muted-foreground text-[11px]">• GitHub Actions CI/CD</text>
          <text x="706" y="328" className="fill-muted-foreground text-[11px]">• Live: cleahub.co.ke</text>

          {/* Connectors */}
          <line x1="230" y1="110" x2="296" y2="110" className="stroke-muted-foreground" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <text x="263" y="96" textAnchor="middle" className="fill-muted-foreground font-mono text-[8.5px]">JWT +</text>
          <text x="263" y="106" textAnchor="middle" className="fill-muted-foreground font-mono text-[8.5px]">Tenant</text>

          <line x1="230" y1="280" x2="296" y2="320" className="stroke-muted-foreground" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <text x="260" y="286" textAnchor="middle" className="fill-muted-foreground font-mono text-[8.5px]">API Key</text>

          <line x1="620" y1="115" x2="686" y2="115" className="stroke-muted-foreground" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="620" y1="245" x2="686" y2="255" className="stroke-muted-foreground" strokeWidth="1.5" markerEnd="url(#arrow)" />
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground">
        CleaHub verified system architecture derived from the repository&apos;s technical documentation (`core`, `ai_assistant`, `mcp_server`, React 18 PWA).
      </figcaption>
    </figure>
  );
}
