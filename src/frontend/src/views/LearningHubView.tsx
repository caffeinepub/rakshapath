import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code,
  Shield,
} from "lucide-react";
import { useState } from "react";
import {
  VulnerabilityCategory,
  useLearningByCategory,
} from "../hooks/useQueries";

const categories: {
  key: VulnerabilityCategory;
  label: string;
  desc: string;
}[] = [
  {
    key: VulnerabilityCategory.sqli,
    label: "SQL Injection",
    desc: "Database manipulation through unsanitized query inputs. Affects any application with a SQL backend.",
  },
  {
    key: VulnerabilityCategory.xss,
    label: "XSS",
    desc: "Cross-Site Scripting: injecting malicious scripts into trusted web pages to hijack user sessions.",
  },
  {
    key: VulnerabilityCategory.jwt,
    label: "JWT Attacks",
    desc: "JSON Web Token vulnerabilities including algorithm confusion, key confusion, and claim manipulation.",
  },
  {
    key: VulnerabilityCategory.ssrf,
    label: "SSRF",
    desc: "Server-Side Request Forgery: forcing the server to make unintended requests to internal resources.",
  },
  {
    key: VulnerabilityCategory.cloud,
    label: "Cloud Security",
    desc: "Misconfigurations and privilege escalation paths in AWS, GCP, and Azure environments.",
  },
  {
    key: VulnerabilityCategory.ai,
    label: "AI/LLM",
    desc: "Prompt injection, jailbreaking, and data exfiltration attacks on AI-powered applications.",
  },
];

const PAGE_SIZE = 5;

function Skeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="glass-card p-6 animate-pulse">
          <div className="h-5 bg-white/5 rounded w-2/3 mb-3" />
          <div className="h-3 bg-white/5 rounded w-full mb-2" />
          <div className="h-3 bg-white/5 rounded w-5/6" />
        </div>
      ))}
    </div>
  );
}

export default function LearningHubView() {
  const [activeCategory, setActiveCategory] = useState<VulnerabilityCategory>(
    VulnerabilityCategory.sqli,
  );
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useLearningByCategory(
    activeCategory,
    page - 1,
    PAGE_SIZE,
  );

  const totalPages = data
    ? Math.max(1, Math.ceil(Number(data.total) / PAGE_SIZE))
    : 1;

  const handleCategory = (cat: VulnerabilityCategory) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const activeCatInfo = categories.find((c) => c.key === activeCategory)!;

  // Fallback sample items if backend returns empty
  const sampleItems = [
    {
      id: 1n,
      title: "Classic SQL Injection via Login Form",
      category: VulnerabilityCategory.sqli,
      technicalDefinition:
        "SQL Injection occurs when user-supplied data is concatenated directly into a SQL query without proper sanitization. An attacker can alter the query logic to bypass authentication, dump data, or execute system commands.",
      attackFlow: [
        "Identify input fields that interact with the database (login, search, filters)",
        "Test with single-quote ' to trigger a SQL syntax error",
        "Inject payload: admin'-- to comment out the password check",
        "Use UNION SELECT to extract data from other tables",
        "Leverage sqlmap for automated enumeration",
      ],
      vulnerableCodeExample: `// Vulnerable: string concatenation\nconst query = "SELECT * FROM users WHERE username='" + req.body.username + "' AND password='" + req.body.password + "'";\ndb.query(query, callback);`,
      secureCodeExample: `// Secure: parameterized query\nconst query = "SELECT * FROM users WHERE username = ? AND password = ?";\ndb.query(query, [req.body.username, req.body.password], callback);`,
    },
    {
      id: 2n,
      title: "Blind SQL Injection via Boolean-Based Inference",
      category: VulnerabilityCategory.sqli,
      technicalDefinition:
        "Blind SQLi occurs when the application doesn't return error messages but changes behavior based on query truth. Attackers infer data one bit at a time using conditional responses.",
      attackFlow: [
        "Confirm vulnerability: append AND 1=1 (true) vs AND 1=2 (false)",
        "Observe different page responses or HTTP status codes",
        "Extract data length: AND LENGTH(database())=5",
        "Extract data char by char: AND SUBSTRING(database(),1,1)='a'",
        "Automate with sqlmap --technique=B",
      ],
      vulnerableCodeExample:
        "// Vulnerable: unfiltered parameter in WHERE clause\nconst id = req.params.id;\nconst q = `SELECT * FROM products WHERE id=` + id;",
      secureCodeExample: `// Secure: strict integer validation + parameterized\nconst id = parseInt(req.params.id, 10);\nif (isNaN(id)) return res.status(400).send('Invalid ID');\nconst q = 'SELECT * FROM products WHERE id = ?';\ndb.query(q, [id], callback);`,
    },
  ];

  const items = data?.items && data.items.length > 0 ? data.items : sampleItems;

  return (
    <main className="bg-midnight min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <span className="section-label">KNOWLEDGE BASE</span>
          <h1 className="section-title mt-2">Vulnerability Learning Hub</h1>
          <div className="section-divider" />
          <p className="text-secondary-rp text-sm mt-4 max-w-2xl">
            Deep-dive technical guides for security researchers, developers, and
            pentesters. Each entry includes attack flows and secure remediation
            patterns.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ─── SIDEBAR ─── */}
          <aside className="lg:w-56 shrink-0" data-ocid="learning.panel">
            {/* Mobile: horizontal scroll tabs */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat.key}
                  onClick={() => handleCategory(cat.key)}
                  data-ocid="learning.tab"
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                    activeCategory === cat.key
                      ? "bg-orange-accent text-white orange-glow"
                      : "glass text-secondary-rp hover:text-primary-rp"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Desktop: sticky sidebar */}
            <div className="hidden lg:block glass-card p-4 sticky top-20">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.06]">
                <BookOpen size={16} className="text-orange-accent" />
                <span className="section-label text-[10px]">VULN GUIDE</span>
              </div>
              <nav className="space-y-1">
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat.key}
                    onClick={() => handleCategory(cat.key)}
                    data-ocid="learning.tab"
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                      activeCategory === cat.key
                        ? "bg-orange-accent/15 text-orange-accent border border-orange-accent/30"
                        : "text-secondary-rp hover:bg-white/5 hover:text-primary-rp"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* ─── MAIN CONTENT ─── */}
          <div className="flex-1 min-w-0">
            {/* Category header */}
            <div className="glass-card p-5 mb-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-accent/10 flex items-center justify-center shrink-0">
                <Shield size={20} className="text-blue-accent" />
              </div>
              <div>
                <h2 className="font-jakarta font-bold text-lg text-primary-rp">
                  {activeCatInfo.label}
                </h2>
                <p className="text-secondary-rp text-sm">
                  {activeCatInfo.desc}
                </p>
              </div>
            </div>

            {/* Loading / Error / Items */}
            {isLoading ? (
              <div data-ocid="learning.loading_state">
                <Skeleton />
              </div>
            ) : isError ? (
              <div
                className="glass-card p-8 text-center"
                data-ocid="learning.error_state"
              >
                <p className="text-red-400 text-sm">
                  Failed to load content. Please try again.
                </p>
              </div>
            ) : (
              <div className="space-y-6" data-ocid="learning.list">
                {items.map((item, idx) => (
                  <article
                    key={Number(item.id)}
                    className="glass-card p-6 hover:scale-[1.005] transition-all duration-300"
                    data-ocid={`learning.item.${idx + 1}`}
                  >
                    {/* Title + badge */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <h3 className="font-jakarta font-bold text-base text-primary-rp">
                        {item.title}
                      </h3>
                      <span className="shrink-0 px-2 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest rounded bg-blue-accent/15 text-blue-accent border border-blue-accent/20">
                        {item.category}
                      </span>
                    </div>

                    {/* Technical Definition */}
                    <div className="mb-5">
                      <h4 className="text-xs uppercase tracking-widest font-mono text-orange-accent mb-2">
                        Technical Definition
                      </h4>
                      <p className="text-secondary-rp text-sm leading-relaxed">
                        {item.technicalDefinition}
                      </p>
                    </div>

                    {/* Attack Flow */}
                    <div className="mb-5">
                      <h4 className="text-xs uppercase tracking-widest font-mono text-blue-accent mb-3 flex items-center gap-2">
                        <Code size={12} /> Attack Flow
                      </h4>
                      <div className="code-block code-attack">
                        {item.attackFlow.map((step, si) => (
                          // biome-ignore lint/suspicious/noArrayIndexKey: steps have no stable id
                          <div key={si} className="flex gap-3 mb-1">
                            <span className="text-orange-accent shrink-0">
                              {si + 1}.
                            </span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Code Comparison */}
                    <div>
                      <h4 className="text-xs uppercase tracking-widest font-mono text-orange-accent mb-3 flex items-center gap-2">
                        <Shield size={12} /> The RakshaPath Fix
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <div className="text-[10px] uppercase tracking-widest font-mono text-red-400 mb-1.5">
                            ⚠ Vulnerable Code
                          </div>
                          <div className="code-block code-vulnerable">
                            {item.vulnerableCodeExample}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase tracking-widest font-mono text-green-400 mb-1.5">
                            ✓ Secure Code
                          </div>
                          <div className="code-block code-secure">
                            {item.secureCodeExample}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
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
                  data-ocid="learning.pagination_prev"
                  className="flex items-center gap-1.5 px-4 py-2 glass rounded-lg text-sm text-secondary-rp
                    hover:text-primary-rp disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft size={14} /> Previous
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pg = i + 1;
                  return (
                    <button
                      type="button"
                      key={pg}
                      onClick={() => setPage(pg)}
                      data-ocid="learning.tab"
                      className={`w-9 h-9 rounded-lg text-sm font-mono transition-all ${
                        page === pg
                          ? "bg-orange-accent text-white orange-glow"
                          : "glass text-secondary-rp hover:text-primary-rp"
                      }`}
                    >
                      {pg}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  data-ocid="learning.pagination_next"
                  className="flex items-center gap-1.5 px-4 py-2 glass rounded-lg text-sm text-secondary-rp
                    hover:text-primary-rp disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
