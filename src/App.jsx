import { useEffect, useMemo, useRef, useState } from "react";

import { APP_VERSION_SHORT, DOWNLOAD_URL, ISSUES_URL, LICENSE_URL, REPO_URL } from "./product";

const navLinks = [
  { id: "features", label: "Features" },
  { id: "deep-dive", label: "Product" },
  { id: "compare", label: "vs Portal" },
  { id: "security", label: "Security" },
  { id: "download", label: "Download" },
  { id: "faq", label: "FAQ" },
];

const heroBullets = [
  "Azure CLI auto-discovery — no manual keys to paste",
  "Always Encrypted documents decrypted via Key Vault",
  "Insights dashboard with partition heatmap and RU regressions",
];

const trustBadges = [
  "Cosmos DB NoSQL",
  "Azure Key Vault",
  "Azure Monitor",
  "AAD / Azure CLI",
  "AEAD-AES-256-CBC",
];

const featurePillars = [
  {
    key: "discover",
    title: "Zero-paste connections",
    desc: "Discover every Cosmos account your Azure CLI session can reach, then save a connection without ever touching a master key.",
    icon: "compass",
  },
  {
    key: "encrypted",
    title: "Always Encrypted, decoded",
    desc: "Client-side encryption policies are honored end-to-end: documents are unwrapped through Key Vault and shown decrypted in the viewer.",
    icon: "lock",
  },
  {
    key: "metrics",
    title: "Usage metrics in-app",
    desc: "Pull RU consumption, throttled requests, and storage from Azure Monitor for 1h, 6h, 24h, or 7-day windows without leaving the workspace.",
    icon: "chart",
  },
  {
    key: "review",
    title: "Database config review",
    desc: "Audit throughput source (database vs container), TTL, and indexing across every container in a database in a single view.",
    icon: "stethoscope",
  },
  {
    key: "advisor",
    title: "Index advisor",
    desc: "Cosmonaut reads your query, diffs against the live indexing policy, and proposes the minimal patch that removes the hot scan.",
    icon: "wand",
  },
  {
    key: "insights",
    title: "Insights dashboard",
    desc: "Expensive queries, partition heatmaps, and RU regressions across sessions — exportable to CSV for incident reviews.",
    icon: "spark",
  },
  {
    key: "ops",
    title: "Real container ops",
    desc: "Import, export, duplicate, and recreate containers with throughput, TTL, and indexing policy preserved across the rebuild.",
    icon: "stack",
  },
  {
    key: "safety",
    title: "Operational safety",
    desc: "Streaming progress, per-document error diagnostics, and abortable jobs — long imports stop being a leap of faith.",
    icon: "shield",
  },
  {
    key: "ux",
    title: "Built for long sessions",
    desc: "Resizable panels, keyboard-driven workflow, saved queries with scope, and themes designed for full workdays in the tool.",
    icon: "layout",
  },
];

const deepDives = [
  {
    key: "encrypted",
    eyebrow: "Always Encrypted",
    title: "Decrypted documents without scripts",
    body: "Cosmonaut implements AEAD_AES_256_CBC_HMAC_SHA256 client-side decryption against Azure Key Vault. Wrap keys never leave Key Vault; data encryption keys are unwrapped just-in-time using your current Azure CLI session.",
    bullets: [
      "Reads ClientEncryptionPolicy from each container",
      "Per-property reveal with original cipher payload preserved",
      "Works against AAD-only accounts — no master keys required",
    ],
    mock: (
      <div className="mock mock-doc">
        <div className="mock-toolbar">
          <span className="dot dot-r" />
          <span className="dot dot-y" />
          <span className="dot dot-g" />
          <span className="mock-title">document.json · session_42</span>
        </div>
        <div className="mock-body mono">
          <div>{"{"}</div>
          <div> "id": "ses_42",</div>
          <div> "userId": "u_8821",</div>
          <div className="row-enc">
            <span> "ssn":</span>
            <span className="cipher">"AQID…fa9d"</span>
            <span className="reveal">→ "***-**-1842"</span>
          </div>
          <div className="row-enc">
            <span> "email":</span>
            <span className="cipher">"AQID…012b"</span>
            <span className="reveal">→ "ada@lovelace.io"</span>
          </div>
          <div> "createdAt": "2026-05-22T18:04Z"</div>
          <div>{"}"}</div>
        </div>
        <div className="mock-footer">
          <span className="pill pill-mint">Key Vault unwrap OK</span>
          <span className="pill pill-cyan">2 props decrypted</span>
        </div>
      </div>
    ),
  },
  {
    key: "insights",
    eyebrow: "Insights dashboard",
    title: "See what your queries are actually costing",
    body: "Every query run feeds an in-process telemetry log: charge, duration, partition key range, retry count. The dashboard surfaces the regressions before they page someone.",
    bullets: [
      "Top expensive queries with RU drift across runs",
      "Partition heatmap to spot fan-out and hot keys",
      "One-click CSV export for incident review docs",
    ],
    mock: (
      <div className="mock mock-insights">
        <div className="mock-toolbar">
          <span className="mock-title">Insights · last 24h</span>
          <span className="pill pill-amber">3 regressions</span>
        </div>
        <div className="mock-section">
          <div className="mock-label">Top expensive queries</div>
          <div className="mock-bar">
            <span className="bar-label mono">SELECT * FROM c WHERE c.tenant=…</span>
            <span className="bar">
              <span style={{ width: "92%" }} />
            </span>
            <span className="bar-val">412 RU</span>
          </div>
          <div className="mock-bar">
            <span className="bar-label mono">SELECT TOP 1 * FROM c ORDER BY…</span>
            <span className="bar">
              <span style={{ width: "67%" }} />
            </span>
            <span className="bar-val">298 RU</span>
          </div>
          <div className="mock-bar">
            <span className="bar-label mono">SELECT VALUE COUNT(1) FROM c…</span>
            <span className="bar">
              <span style={{ width: "41%" }} />
            </span>
            <span className="bar-val">183 RU</span>
          </div>
        </div>
        <div className="mock-section">
          <div className="mock-label">Partition heatmap</div>
          <div className="heatmap">
            {Array.from({ length: 32 }, (_, index) => `partition-${index}`).map((partition) => {
              const index = Number(partition.replace("partition-", ""));
              const heat = [3, 7, 12, 18, 21, 27].includes(index)
                ? "hot"
                : index % 5 === 0
                  ? "warm"
                  : "cool";
              return <span key={partition} className={`heat heat-${heat}`} />;
            })}
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "advisor",
    eyebrow: "Index advisor",
    title: "From slow query to indexing patch in one read",
    body: "Cosmonaut parses the failing query, inspects the container’s indexing policy, and emits the smallest diff that flips the lookup from scan to seek. Apply it from the same panel.",
    bullets: [
      "Suggests included / composite paths from query predicates",
      "Preview the policy diff before apply",
      "Apply policy in-place with progress and rollback notes",
    ],
    mock: (
      <div className="mock mock-advisor">
        <div className="mock-toolbar">
          <span className="mock-title">Index advisor</span>
          <span className="pill pill-mint">1 suggestion</span>
        </div>
        <div className="mock-body mono">
          <div className="diff-add">+ "includedPaths": [</div>
          <div className="diff-add">+ {`{ "path": "/tenant/?" }`},</div>
          <div className="diff-add">+ {`{ "path": "/createdAt/?" }`}</div>
          <div className="diff-add">+ ],</div>
          <div className="diff-add">+ "compositeIndexes": [[</div>
          <div className="diff-add">+ {`{ "path":"/tenant","order":"ascending" }`},</div>
          <div className="diff-add">+ {`{ "path":"/createdAt","order":"descending" }`}</div>
          <div className="diff-add">+ ]]</div>
        </div>
        <div className="mock-footer">
          <span className="pill pill-cyan">Estimated −78% RU on this query</span>
        </div>
      </div>
    ),
  },
  {
    key: "metrics",
    eyebrow: "Usage metrics",
    title: "Azure Monitor, but in your query workspace",
    body: "Switch a connection, pick a window — Cosmonaut pulls Total Request Units, Throttled Requests, and Data Usage straight from Azure Monitor and renders them next to the query that caused them.",
    bullets: [
      "PT1H, PT6H, PT24H, P7D ranges",
      "Per-metric min / avg / max summary",
      "Auto-refresh while a long job is running",
    ],
    mock: (
      <div className="mock mock-metrics">
        <div className="mock-toolbar">
          <span className="mock-title">Usage metrics · last 6h</span>
          <span className="pill pill-cyan">live</span>
        </div>
        <div className="metric-row">
          <div>
            <div className="mock-label">Total Request Units</div>
            <div className="metric-big">412k</div>
            <div className="metric-sub">avg 1.14k · peak 6.8k</div>
          </div>
          <Sparkline points={[8, 12, 9, 14, 22, 17, 31, 26, 19, 38, 44, 29, 33, 47, 52, 36]} />
        </div>
        <div className="metric-row">
          <div>
            <div className="mock-label">Throttled requests (429)</div>
            <div className="metric-big">14</div>
            <div className="metric-sub">3 partitions affected</div>
          </div>
          <Sparkline points={[0, 0, 1, 0, 2, 0, 0, 4, 1, 0, 3, 0, 0, 2, 0, 1]} accent="amber" />
        </div>
      </div>
    ),
  },
];

const comparison = [
  {
    label: "Open a connection",
    portal: "Sign in, click through tenant + subscription + resource",
    cosmo: "Pick from Azure CLI discovery list",
  },
  {
    label: "Run a query",
    portal: "Slow editor, page reload between tabs",
    cosmo: "Tabbed editor, RU + duration per run",
  },
  {
    label: "See expensive queries",
    portal: "Not available without custom Log Analytics",
    cosmo: "Built-in insights dashboard",
  },
  {
    label: "Suggest indexes",
    portal: "Manual policy editing",
    cosmo: "One-click index advisor with diff preview",
  },
  {
    label: "Read Always Encrypted docs",
    portal: "Cipher text only",
    cosmo: "Decrypted in viewer via Key Vault",
  },
  {
    label: "Duplicate a container",
    portal: "Manual recreate, lose settings",
    cosmo: "Throughput + TTL + indexing preserved",
  },
  {
    label: "Import / export",
    portal: "Data Migration Tool or scripts",
    cosmo: "Streaming with per-doc error report",
  },
];

const securityPoints = [
  {
    title: "Desktop-first by design",
    description:
      "Cosmonaut runs locally and has no telemetry. It talks to the Azure services you connect it to, and checks GitHub for updates at startup.",
    icon: "shield",
  },
  {
    title: "Keys never touch the UI",
    description:
      "Master keys live in the Rust process. The frontend only ever sees a redacted ConnectionInfo struct.",
    icon: "lock",
  },
  {
    title: "AAD / Azure CLI auth",
    description:
      "Connect with your Azure CLI session for keyless access — short-lived tokens, no shared secrets to rotate.",
    icon: "key",
  },
  {
    title: "Key Vault for encryption",
    description:
      "Always Encrypted unwrap goes through Azure Key Vault. Cosmonaut never sees the customer-managed wrap key.",
    icon: "vault",
  },
  {
    title: "Offline-friendly",
    description:
      "Once a connection is established, core workflows continue working without cloud account dependencies.",
    icon: "wifi",
  },
  {
    title: "Open source",
    description:
      "The full source is on GitHub under Apache-2.0. Read how keys and queries are handled, or build the app yourself.",
    icon: "doc",
  },
];

const faqItems = [
  {
    q: "Is Cosmonaut open-source?",
    a: "Yes. The source is on GitHub under the Apache License 2.0. You can read it, change it, and redistribute it under the terms of that license.",
  },
  {
    q: "Which Cosmos DB APIs are supported?",
    a: "Cosmos DB for NoSQL is the supported surface today. Other APIs (Mongo, Cassandra, Gremlin, Table) are out of scope.",
  },
  {
    q: "Does it work without an Azure CLI session?",
    a: "Yes. You can paste a connection string and master key, but Azure CLI discovery is the recommended path because it avoids storing long-lived secrets.",
  },
  {
    q: "How is Always Encrypted decrypted?",
    a: "Cosmonaut reads the container's ClientEncryptionPolicy, fetches the wrapped DEK from the metadata container, and unwraps it through Azure Key Vault using AEAD_AES_256_CBC_HMAC_SHA256. The wrap key never leaves Key Vault.",
  },
  {
    q: "Is it really free?",
    a: "Yes. Every feature is available to everyone, at home or at work. Azure still bills you for the resources you use, including the request units your queries consume.",
  },
  {
    q: "Do I need an account?",
    a: "No. There is nothing to sign up for or activate. Install the app and connect it to your Cosmos DB account.",
  },
  {
    q: "Which platforms does it run on?",
    a: "macOS (Apple silicon and Intel) and Windows (x64).",
  },
  {
    q: "How do updates work?",
    a: "The app checks GitHub for a newer release when it starts and offers to install it. Update packages are signed and verified before they are applied.",
  },
  {
    q: "Where do I ask a question, report a bug, or contribute?",
    a: "On GitHub. Open an issue for questions, bugs, and feature requests, or send a pull request.",
  },
];

function Icon({ name }) {
  const stroke = {
    "aria-hidden": true,
    fill: "none",
    focusable: false,
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (name) {
    case "compass":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Compass</title>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2z" />
        </svg>
      );
    case "lock":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Lock</title>
          <rect x="4" y="10" width="16" height="10" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Chart</title>
          <path d="M4 19h16" />
          <path d="M6 16V9" />
          <path d="M11 16V5" />
          <path d="M16 16v-5" />
        </svg>
      );
    case "stethoscope":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Stethoscope</title>
          <path d="M6 4v6a4 4 0 0 0 8 0V4" />
          <path d="M10 14v2a4 4 0 0 0 8 0v-2" />
          <circle cx="18" cy="10" r="2" />
        </svg>
      );
    case "wand":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Wand</title>
          <path d="m4 20 12-12" />
          <path d="M14 4h2v2" />
          <path d="M18 8h2v2" />
          <path d="M4 14v2h2" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Spark</title>
          <path d="m12 3 2.2 5.6L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.4L12 3z" />
        </svg>
      );
    case "stack":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Stack</title>
          <path d="m4 8 8-4 8 4-8 4-8-4z" />
          <path d="m4 13 8 4 8-4" />
          <path d="m4 18 8 4 8-4" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Shield</title>
          <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" />
        </svg>
      );
    case "layout":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Layout</title>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M4 10h16" />
          <path d="M10 10v10" />
        </svg>
      );
    case "key":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Key</title>
          <circle cx="8" cy="14" r="4" />
          <path d="m11.5 11 8-8" />
          <path d="m15 6 3 3" />
        </svg>
      );
    case "vault":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Vault</title>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 6v1" />
          <path d="M12 17v1" />
        </svg>
      );
    case "wifi":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Wifi</title>
          <path d="M3 9a14 14 0 0 1 18 0" />
          <path d="M6 12.5a9 9 0 0 1 12 0" />
          <path d="M9 16a4 4 0 0 1 6 0" />
          <circle cx="12" cy="19" r="0.6" fill="currentColor" />
        </svg>
      );
    case "doc":
      return (
        <svg viewBox="0 0 24 24" {...stroke}>
          <title>Document</title>
          <path d="M6 3h8l4 4v14H6z" />
          <path d="M14 3v4h4" />
        </svg>
      );
    default:
      return null;
  }
}

function Sparkline({ points, accent = "mint" }) {
  const w = 220;
  const h = 56;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const dx = w / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * dx;
      const y = h - ((p - min) / Math.max(1, max - min)) * (h - 4) - 2;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  const last = points[points.length - 1];
  const lx = (points.length - 1) * dx;
  const ly = h - ((last - min) / Math.max(1, max - min)) * (h - 4) - 2;
  return (
    <svg
      aria-hidden="true"
      className={`spark spark-${accent}`}
      focusable="false"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
    >
      <path d={path} />
      <circle cx={lx} cy={ly} r="3" />
    </svg>
  );
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => {
      observers.forEach((o) => {
        o.disconnect();
      });
    };
  }, [ids]);
  return active;
}

function Hero() {
  const [typed, setTyped] = useState("");
  const target = "SELECT TOP 100 * FROM c WHERE c.tenant = 'acme' ORDER BY c._ts DESC";
  useEffect(() => {
    let i = 0;
    setTyped("");
    const t = window.setInterval(() => {
      i += 1;
      setTyped(target.slice(0, i));
      if (i >= target.length) window.clearInterval(t);
    }, 24);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> v{APP_VERSION_SHORT} · Cosmos DB for NoSQL
          </span>
          <h1>
            The Cosmos DB workspace your team
            <span className="grad"> opens before the portal.</span>
          </h1>
          <p className="lede">
            Cosmonaut is a free, open-source desktop app for engineers who run Cosmos DB every day. Discover accounts
            through Azure CLI, decrypt Always Encrypted documents in place, and catch RU regressions
            before they reach production.
          </p>
          <ul className="hero-list">
            {heroBullets.map((b) => (
              <li key={b}>
                <CheckMark />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="cta primary" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
              Download
              <ArrowRight />
            </a>
            <a className="cta ghost" href={REPO_URL} target="_blank" rel="noreferrer">
              View source on GitHub
            </a>
          </div>
          <div className="trust-row">
            {trustBadges.map((b) => (
              <span className="trust-pill" key={b}>
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-mock">
          <div className="window">
            <div className="window-bar">
              <span className="dot dot-r" />
              <span className="dot dot-y" />
              <span className="dot dot-g" />
              <span className="window-title">cosmonaut · acme-prod · sessions</span>
            </div>
            <div className="window-body">
              <aside className="mock-tree">
                <div className="tree-h">CONNECTIONS</div>
                <div className="tree-row tree-active">
                  <Icon name="stack" /> acme-prod
                </div>
                <div className="tree-row indent">
                  sessions <span className="muted">· 4.2M</span>
                </div>
                <div className="tree-row indent">
                  tenants <span className="muted">· 318</span>
                </div>
                <div className="tree-row indent">
                  audit <span className="muted">· 12.7M</span>
                </div>
                <div className="tree-row">
                  <Icon name="stack" /> staging
                </div>
                <div className="tree-row">
                  <Icon name="stack" /> dev-sandbox
                </div>
              </aside>
              <div className="mock-main">
                <div className="mock-tabs">
                  <span className="tab tab-active">sessions.sql</span>
                  <span className="tab">tenants.sql</span>
                  <span className="tab">+</span>
                </div>
                <div className="mock-editor mono">
                  <span className="prompt">›</span>
                  <span>{typed}</span>
                  <span className="caret" />
                </div>
                <div className="mock-results">
                  <div className="res-head">
                    <span className="pill pill-mint">Table</span>
                    <span className="pill">JSON</span>
                    <span className="pill">Stats</span>
                    <span className="pill">Insights</span>
                    <span className="res-meta">
                      <b>87 rows</b> · <b>14 RU</b> · 38 ms
                    </span>
                  </div>
                  <div className="res-table mono">
                    <div className="res-row res-head-row">
                      <span>id</span>
                      <span>tenant</span>
                      <span>userId</span>
                      <span>_ts</span>
                    </div>
                    {[
                      ["ses_8841", "acme", "u_001", "2026-05-23T18:04"],
                      ["ses_8840", "acme", "u_117", "2026-05-23T18:03"],
                      ["ses_8839", "acme", "u_402", "2026-05-23T18:01"],
                      ["ses_8838", "acme", "u_117", "2026-05-23T17:59"],
                    ].map((r) => (
                      <div className="res-row" key={r[0]}>
                        {r.map((c) => (
                          <span key={`${r[0]}-${c}`}>{c}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="float-card float-card-1">
            <Icon name="lock" />
            <div>
              <div className="fc-t">Always Encrypted</div>
              <div className="fc-s">2 properties decrypted</div>
            </div>
          </div>
          <div className="float-card float-card-2">
            <Icon name="spark" />
            <div>
              <div className="fc-t">Index advisor</div>
              <div className="fc-s">−78% RU available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckMark() {
  return (
    <svg className="check" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="9" />
      <path d="m6 10 3 3 5-6" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="arrow">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function Features() {
  return (
    <section className="block" id="features">
      <div className="block-head">
        <span className="eyebrow eyebrow-line">Why Cosmonaut</span>
        <h2>Everything you reach for during a Cosmos incident.</h2>
        <p className="sub">
          Nine workflows, one window. Built from real on-call sessions, not feature checklists.
        </p>
      </div>
      <div className="features-grid">
        {featurePillars.map((f) => (
          <article className="feature-card" key={f.key}>
            <div className="feature-icon">
              <Icon name={f.icon} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function DeepDive() {
  return (
    <section className="block" id="deep-dive">
      <div className="block-head">
        <span className="eyebrow eyebrow-line">Inside the product</span>
        <h2>Four workflows worth seeing.</h2>
      </div>
      <div className="deep-list">
        {deepDives.map((d, i) => (
          <article key={d.key} className={`deep-row ${i % 2 ? "deep-rev" : ""}`}>
            <div className="deep-copy">
              <span className="eyebrow">{d.eyebrow}</span>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              <ul>
                {d.bullets.map((b) => (
                  <li key={b}>
                    <CheckMark />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="deep-mock">{d.mock}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Compare() {
  return (
    <section className="block" id="compare">
      <div className="block-head">
        <span className="eyebrow eyebrow-line">vs Azure Portal</span>
        <h2>Same Cosmos, different workday.</h2>
      </div>
      <div className="table-wrap">
        <table className="cmp">
          <thead>
            <tr>
              <th></th>
              <th>Azure Portal</th>
              <th>
                <span className="th-brand">Cosmonaut</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td className="cmp-portal">{row.portal}</td>
                <td className="cmp-yes">
                  <CheckMark />
                  <span>{row.cosmo}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Security() {
  return (
    <section className="block" id="security">
      <div className="block-head">
        <span className="eyebrow eyebrow-line">Security</span>
        <h2>Built for teams that have to ask the security question.</h2>
      </div>
      <div className="features-grid">
        {securityPoints.map((s) => (
          <article className="feature-card" key={s.title}>
            <div className="feature-icon">
              <Icon name={s.icon} />
            </div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </article>
        ))}
      </div>
      <div className="contact-cta">
        <div>
          <h3>Have a question or found a bug?</h3>
          <p>Questions, bug reports, and feature requests all go through GitHub issues.</p>
        </div>
        <a className="cta primary" href={ISSUES_URL} target="_blank" rel="noreferrer">
          Open an issue
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}

function Download() {
  return (
    <section className="block" id="download">
      <div className="block-head">
        <span className="eyebrow eyebrow-line">Download</span>
        <h2>Free and open source.</h2>
        <p className="sub">Every feature is included, and you do not need an account.</p>
      </div>

      <div className="download-actions">
        <a className="cta primary" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
          Download for macOS and Windows
          <ArrowRight />
        </a>
        <a className="cta ghost" href={REPO_URL} target="_blank" rel="noreferrer">
          View source on GitHub
        </a>
      </div>

      <p className="download-note">
        Cosmonaut is released under the{" "}
        <a href={LICENSE_URL} target="_blank" rel="noreferrer">
          Apache License 2.0
        </a>
        . To build it yourself, follow the steps in the{" "}
        <a href={`${REPO_URL}#readme`} target="_blank" rel="noreferrer">
          README
        </a>
        .
      </p>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="block" id="faq">
      <div className="block-head">
        <span className="eyebrow eyebrow-line">FAQ</span>
        <h2>Answers before you ask.</h2>
      </div>
      <div className="faq-list">
        {faqItems.map((item, i) => {
          const isOpen = open === i;
          return (
            <article key={item.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
              <button
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.q}</span>
                <span className="faq-chev" aria-hidden="true">
                  <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20">
                    <path
                      d="m5 8 5 5 5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
              {isOpen ? <p className="faq-a">{item.a}</p> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="brand">
            <span className="brand-orb" />
            <span className="brand-text">Cosmonaut</span>
          </div>
          <p className="footer-tag">The Cosmos DB workspace for engineering teams.</p>
        </div>
        <div>
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#deep-dive">Deep dive</a>
          <a href="#compare">vs Azure Portal</a>
          <a href="#download">Download</a>
        </div>
        <div>
          <h4>Trust</h4>
          <a href="#security">Security</a>
          <a href="#faq">FAQ</a>
        </div>
        <div>
          <h4>Open source</h4>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            Source code
          </a>
          <a href={ISSUES_URL} target="_blank" rel="noreferrer">
            Issues
          </a>
          <a href={LICENSE_URL} target="_blank" rel="noreferrer">
            Apache-2.0 license
          </a>
          <p className="footer-muted">© {new Date().getFullYear()} Cosmonaut Tools</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const sectionIds = useMemo(() => navLinks.map((n) => n.id), []);
  const active = useScrollSpy(sectionIds);
  const topRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow bg-glow-1" aria-hidden="true" />
      <div className="bg-glow bg-glow-2" aria-hidden="true" />

      <header className="topbar" ref={topRef}>
        <div className="topbar-inner">
          <button type="button" className="brand brand-btn" onClick={() => scrollTo("top")}>
            <span className="brand-orb" />
            <span className="brand-text">Cosmonaut</span>
            <span className="brand-ver">{APP_VERSION_SHORT}</span>
          </button>
          <nav className="topnav" aria-label="Main">
            {navLinks.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`nav-btn ${active === item.id ? "is-active" : ""}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="topbar-cta">
            <a className="cta tiny ghost" href={REPO_URL} target="_blank" rel="noreferrer">
              View source
            </a>
            <a className="cta tiny primary" href={DOWNLOAD_URL} target="_blank" rel="noreferrer">
              Download
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Features />
        <DeepDive />
        <Compare />
        <Security />
        <Download />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}
