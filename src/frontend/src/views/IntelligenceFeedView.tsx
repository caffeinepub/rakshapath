import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Radio,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import type { IntelligenceItem } from "../backend";
import {
  Severity,
  useIntelligenceBySeverity,
  useIntelligenceFeed,
} from "../hooks/useQueries";

const PAGE_SIZE = 10;

type SeverityFilter = "all" | Severity;

const severityConfig = {
  [Severity.critical]: {
    label: "Critical",
    color: "text-red-400",
    bg: "bg-red-500/15",
    border: "border-red-500/30",
    dot: "bg-red-400",
  },
  [Severity.high]: {
    label: "High",
    color: "text-orange-400",
    bg: "bg-orange-500/15",
    border: "border-orange-500/30",
    dot: "bg-orange-400",
  },
  [Severity.medium]: {
    label: "Medium",
    color: "text-yellow-400",
    bg: "bg-yellow-500/15",
    border: "border-yellow-500/30",
    dot: "bg-yellow-400",
  },
  [Severity.low]: {
    label: "Low",
    color: "text-green-400",
    bg: "bg-green-500/15",
    border: "border-green-500/30",
    dot: "bg-green-400",
  },
};

const sampleItems: IntelligenceItem[] = [
  {
    id: 1n,
    title: "CVE-2025-4891: Critical RCE in Apache Struts 2.x",
    description:
      "A remote code execution vulnerability in Apache Struts 2 allows unauthenticated attackers to execute arbitrary OS commands via crafted Content-Type headers. CVSS score: 9.8.",
    severity: Severity.critical,
    date: "2025-12-15",
    source: "NVD",
    tags: ["RCE", "Apache", "Struts", "Java"],
  },
  {
    id: 2n,
    title: "CVE-2025-3382: High-Severity Auth Bypass in Fortinet FortiOS",
    description:
      "An authentication bypass vulnerability in FortiOS SSL-VPN allows remote attackers to gain superadmin privileges via specially crafted HTTP requests.",
    severity: Severity.high,
    date: "2025-12-14",
    source: "Fortinet PSIRT",
    tags: ["Auth Bypass", "VPN", "Fortinet", "FortiOS"],
  },
  {
    id: 3n,
    title: "Prompt Injection Attacks Targeting Enterprise LLM Deployments",
    description:
      "RakshaPath research team has identified a new class of indirect prompt injection attacks that exfiltrate confidential data from enterprise RAG pipelines with 73% success rate.",
    severity: Severity.high,
    date: "2025-12-13",
    source: "RakshaPath Research",
    tags: ["AI/ML", "LLM", "Prompt Injection", "RAG"],
  },
  {
    id: 4n,
    title: "CVE-2025-2901: Medium — AWS S3 ACL Misconfiguration Pattern",
    description:
      "Widespread misconfiguration pattern discovered in AWS S3 buckets using legacy ACL permissions exposes PII data to public read access across thousands of cloud deployments.",
    severity: Severity.medium,
    date: "2025-12-12",
    source: "AWS Security",
    tags: ["Cloud", "AWS", "S3", "Misconfiguration"],
  },
  {
    id: 5n,
    title: "JWT Algorithm Confusion Attacks: A Field Guide",
    description:
      "In-depth analysis of RS256-to-HS256 algorithm confusion attacks affecting major JWT libraries including jsonwebtoken, PyJWT, and java-jwt.",
    severity: Severity.high,
    date: "2025-12-11",
    source: "RakshaPath Research",
    tags: ["JWT", "Crypto", "Auth", "Node.js"],
  },
  {
    id: 6n,
    title: "CVE-2025-1742: Critical — Kubernetes API Server RBAC Bypass",
    description:
      "A privilege escalation vulnerability in Kubernetes API server allows users with minimal permissions to gain cluster-admin through crafted RBAC aggregation rules.",
    severity: Severity.critical,
    date: "2025-12-10",
    source: "Kubernetes Security",
    tags: ["K8s", "RBAC", "Container", "Privilege Escalation"],
  },
];

function CVECard({ item, idx }: { item: IntelligenceItem; idx: number }) {
  const sev = severityConfig[item.severity] ?? severityConfig[Severity.medium];
  return (
    <article
      className="glass-card p-5 hover:scale-[1.005] hover:shadow-card-hover transition-all duration-300"
      data-ocid={`feed.item.${idx + 1}`}
    >
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest ${
            sev.bg
          } ${sev.color} border ${sev.border}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${sev.dot} animate-pulse-slow`}
          />
          {sev.label}
        </span>
        <span className="text-secondary-rp/60 text-xs font-mono">
          {item.date}
        </span>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-accent/10 text-blue-accent border border-blue-accent/20">
          {item.source}
        </span>
      </div>

      <h3 className="font-jakarta font-bold text-sm text-primary-rp mb-2 leading-snug">
        {item.title}
      </h3>
      <p className="text-secondary-rp text-sm leading-relaxed mb-4">
        {item.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/[0.08] text-secondary-rp"
          >
            {tag}
          </span>
        ))}
      </div>

      <span className="text-blue-accent text-xs font-semibold hover:text-blue-300 cursor-pointer transition-colors flex items-center gap-1">
        Read Report →
      </span>
    </article>
  );
}

function FeedSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="glass-card p-5 animate-pulse">
          <div className="flex gap-2 mb-3">
            <div className="h-5 w-16 bg-white/5 rounded-full" />
            <div className="h-5 w-24 bg-white/5 rounded" />
          </div>
          <div className="h-4 bg-white/5 rounded w-3/4 mb-2" />
          <div className="h-3 bg-white/5 rounded w-full mb-1" />
          <div className="h-3 bg-white/5 rounded w-5/6" />
        </div>
      ))}
    </div>
  );
}

export default function IntelligenceFeedView() {
  const [filter, setFilter] = useState<SeverityFilter>("all");
  const [page, setPage] = useState(1);

  const feedQuery = useIntelligenceFeed(page - 1, PAGE_SIZE);
  const severityQuery = useIntelligenceBySeverity(
    filter !== "all" ? (filter as Severity) : null,
    page - 1,
    PAGE_SIZE,
  );

  const activeQuery = filter === "all" ? feedQuery : severityQuery;
  const rawItems = activeQuery.data?.items ?? [];
  const items = rawItems.length > 0 ? rawItems : sampleItems;
  const total = activeQuery.data
    ? Number(activeQuery.data.total)
    : sampleItems.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const handleFilter = (f: SeverityFilter) => {
    setFilter(f);
    setPage(1);
  };

  // Sidebar advisories — top 3
  const advisories = items.slice(0, 3);

  const filterButtons: { label: string; value: SeverityFilter }[] = [
    { label: "All", value: "all" },
    { label: "Critical", value: Severity.critical },
    { label: "High", value: Severity.high },
    { label: "Medium", value: Severity.medium },
  ];

  return (
    <main className="bg-midnight min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-1">
            <Radio size={14} className="text-red-400 animate-pulse-slow" />
            <span className="section-label">LIVE FEED</span>
          </div>
          <h1 className="section-title mt-1">Intelligence Feed</h1>
          <div className="section-divider" />
          <p className="text-secondary-rp text-sm mt-4">
            Real-time CVE advisories, threat research, and security intelligence
            from RakshaPath analysts.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ─── MAIN FEED ─── */}
          <div className="flex-1 min-w-0">
            {/* Filters */}
            <div className="flex gap-2 flex-wrap mb-6">
              {filterButtons.map((btn) => (
                <button
                  type="button"
                  key={btn.value}
                  onClick={() => handleFilter(btn.value)}
                  data-ocid="feed.tab"
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                    filter === btn.value
                      ? btn.value === "all"
                        ? "bg-blue-accent text-white blue-glow"
                        : btn.value === Severity.critical
                          ? "bg-red-500 text-white"
                          : btn.value === Severity.high
                            ? "bg-orange-500 text-white"
                            : "bg-yellow-500 text-black"
                      : "glass text-secondary-rp hover:text-primary-rp"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Feed items */}
            {activeQuery.isLoading ? (
              <div data-ocid="feed.loading_state">
                <FeedSkeleton />
              </div>
            ) : activeQuery.isError ? (
              <div
                className="glass-card p-8 text-center"
                data-ocid="feed.error_state"
              >
                <AlertCircle size={32} className="text-red-400 mx-auto mb-3" />
                <p className="text-red-400 text-sm">
                  Failed to load intelligence feed.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item, idx) => (
                  <CVECard key={Number(item.id)} item={item} idx={idx} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  data-ocid="feed.pagination_prev"
                  className="flex items-center gap-1.5 px-4 py-2 glass rounded-lg text-sm text-secondary-rp
                    hover:text-primary-rp disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft size={14} /> Previous
                </button>

                {Array.from(
                  { length: Math.min(5, totalPages) },
                  (_, i) => i + 1,
                ).map((pg) => (
                  <button
                    type="button"
                    key={pg}
                    onClick={() => setPage(pg)}
                    data-ocid="feed.tab"
                    className={`w-9 h-9 rounded-lg text-sm font-mono transition-all ${
                      page === pg
                        ? "bg-blue-accent text-white blue-glow"
                        : "glass text-secondary-rp hover:text-primary-rp"
                    }`}
                  >
                    {pg}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  data-ocid="feed.pagination_next"
                  className="flex items-center gap-1.5 px-4 py-2 glass rounded-lg text-sm text-secondary-rp
                    hover:text-primary-rp disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* ─── SIDEBAR ─── */}
          <aside className="lg:w-72 shrink-0 space-y-6">
            {/* Live Threat Level */}
            <div
              className="glass-card p-5 sticky top-20"
              data-ocid="feed.panel"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                  <span className="section-label text-[10px]">
                    LIVE THREAT LEVEL
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-secondary-rp/60 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-blink" />
                  LIVE
                </div>
              </div>

              {/* Elevated indicator */}
              <div className="flex items-center gap-3 mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center animate-glow-pulse">
                  <AlertCircle size={20} className="text-red-400" />
                </div>
                <div>
                  <div className="font-mono font-bold text-sm text-red-400 tracking-widest">
                    ELEVATED
                  </div>
                  <div className="text-secondary-rp/60 text-[10px] font-mono">
                    Threat Status Active
                  </div>
                </div>
              </div>

              {/* Threat bars */}
              <div className="space-y-3 mb-4">
                {[
                  { label: "Critical", pct: 23, color: "bg-red-400" },
                  { label: "High", pct: 45, color: "bg-orange-400" },
                  { label: "Medium", pct: 32, color: "bg-yellow-400" },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-[10px] font-mono mb-1">
                      <span className="text-secondary-rp">{bar.label}</span>
                      <span className="text-secondary-rp/70">{bar.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${bar.color} rounded-full transition-all duration-700`}
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-[10px] font-mono text-secondary-rp/60 pt-3 border-t border-white/[0.06]">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-blink" />
                Last Updated: Live
              </div>
            </div>

            {/* Recent Advisories */}
            <div className="glass-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={14} className="text-orange-accent" />
                <span className="section-label text-[10px]">
                  RECENT ADVISORIES
                </span>
              </div>
              <div className="space-y-3">
                {advisories.map((item) => {
                  const sev =
                    severityConfig[item.severity] ??
                    severityConfig[Severity.medium];
                  return (
                    <div
                      key={Number(item.id)}
                      className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-blue-accent/30 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${sev.dot}`}
                        />
                        <span
                          className={`text-[9px] font-mono font-bold uppercase ${sev.color}`}
                        >
                          {sev.label}
                        </span>
                      </div>
                      <p className="text-secondary-rp text-[11px] leading-snug line-clamp-2">
                        {item.title}
                      </p>
                      <p className="text-secondary-rp/50 text-[10px] font-mono mt-1">
                        {item.date}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
