import {
  AlertTriangle,
  Brain,
  CheckCircle,
  ChevronRight,
  Code2,
  Eye,
  FileText,
  Globe,
  Lock,
  MessageSquare,
  Search,
  Shield,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { useState } from "react";
import AnimatedBackground from "../components/AnimatedBackground";
import { EngagementType, useSubmitContactForm } from "../hooks/useQueries";
import type { View } from "../hooks/useQueries";

interface HomeViewProps {
  onViewChange: (view: View) => void;
}

const services = [
  {
    icon: Globe,
    title: "Web Pentesting",
    description:
      "Comprehensive OWASP Top-10 assessments, logic flaw discovery, and authentication bypass testing for web applications.",
    highlights: [
      "OWASP Top-10 coverage",
      "Business logic & auth bypass",
      "SQLi, XSS, CSRF, IDOR",
      "Detailed remediation report",
    ],
    engagement: EngagementType.web,
  },
  {
    icon: Code2,
    title: "API Pentesting",
    description:
      "REST, GraphQL & gRPC security audits covering injection, broken object-level authorization, and business logic vulnerabilities.",
    highlights: [
      "REST, GraphQL & gRPC audits",
      "BOLA/BFLA & injection testing",
      "Auth & token security review",
      "API threat model mapping",
    ],
    engagement: EngagementType.api,
  },
  {
    icon: Smartphone,
    title: "Mobile Pentesting",
    description:
      "iOS & Android deep-dive security assessments: binary analysis, runtime manipulation, and insecure data storage testing.",
    highlights: [
      "iOS & Android binary analysis",
      "Runtime manipulation & hooking",
      "Insecure data storage checks",
      "Network traffic interception",
    ],
    engagement: EngagementType.mobile,
  },
  {
    icon: Brain,
    title: "AI/LLM Pentesting",
    description:
      "Cutting-edge prompt injection, data exfiltration, and model manipulation assessments for AI-powered applications.",
    highlights: [
      "Prompt injection & jailbreaking",
      "Data exfiltration via LLM",
      "Model manipulation attacks",
      "RAG & agent security review",
    ],
    engagement: EngagementType.ai_llm,
  },
  {
    icon: Target,
    title: "Red Teaming",
    description:
      "Full-spectrum adversary simulations: physical intrusion, social engineering, and persistent APT-style campaigns.",
    highlights: [
      "Multi-vector adversary simulation",
      "Social engineering campaigns",
      "Physical intrusion testing",
      "APT-style persistence & C2",
    ],
    engagement: EngagementType.redTeam,
  },
];

const stats = [
  { value: "500+", label: "Assessments Completed" },
  { value: "99.9%", label: "Client Retention Rate" },
  { value: "Zero", label: "Breaches Post-Engagement" },
  { value: "24/7", label: "Threat Monitoring" },
];

const whyCards = [
  {
    icon: Shield,
    title: "Elite Expertise",
    description:
      "Our team comprises former intelligence operatives, OSCP/OSCE-certified researchers, and Big-4 security veterans with deep domain knowledge.",
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    description:
      "Every finding is documented with a risk rating, proof-of-concept, business impact analysis, and actionable remediation roadmap.",
  },
  {
    icon: Zap,
    title: "Proactive Defense",
    description:
      "We don't just find vulnerabilities — we partner with your team post-engagement to validate fixes and monitor for regression.",
  },
];

const methodologySteps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Scoping Call",
    description:
      "Define objectives, boundaries, and rules of engagement in a confidential briefing.",
  },
  {
    number: "02",
    icon: Search,
    title: "Threat Modeling",
    description:
      "Map your attack surface and identify high-value targets and likely adversary paths.",
  },
  {
    number: "03",
    icon: Target,
    title: "Active Assessment",
    description:
      "Deploy offensive techniques across the defined scope; exploit, pivot, and document.",
  },
  {
    number: "04",
    icon: Lock,
    title: "Evidence Collection",
    description:
      "Capture proof-of-concept exploits, screenshots, and chain-of-impact evidence.",
  },
  {
    number: "05",
    icon: FileText,
    title: "Report Delivery",
    description:
      "Receive a detailed report with risk ratings, business impact, and a prioritized remediation roadmap.",
  },
  {
    number: "06",
    icon: Wrench,
    title: "Remediation Support",
    description:
      "Our team assists with fix validation and re-testing to confirm closure.",
  },
];

export default function HomeView({
  onViewChange: _onViewChange,
}: HomeViewProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    engagementType: EngagementType.web,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitMutation = useSubmitContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitMutation.mutateAsync(formData);
      setSubmitted(true);
    } catch {
      // handled via mutation state
    }
  };

  return (
    <main className="bg-midnight">
      {/* ─── HERO ─── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        data-ocid="hero.section"
      >
        <AnimatedBackground />

        {/* gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight/80 to-midnight pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-accent/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-2/3 left-1/4 w-[300px] h-[300px] rounded-full bg-orange-accent/5 blur-[80px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 pt-24">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-12 h-px bg-blue-accent/60" />
            <span className="section-label text-[11px] text-secondary-rp">
              PREMIER CYBERSECURITY SERVICES
            </span>
            <div className="w-12 h-px bg-blue-accent/60" />
          </div>

          {/* H1 */}
          <h1
            className="font-jakarta font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase leading-[1.05] tracking-tight text-primary-rp mb-6 animate-fade-in-up"
            style={{ textShadow: "0 0 60px rgba(59,130,246,0.2)" }}
          >
            Guiding You To A{" "}
            <span
              className="text-blue-accent"
              style={{ textShadow: "0 0 30px rgba(59,130,246,0.6)" }}
            >
              Safer
            </span>{" "}
            Digital World
          </h1>

          <p className="text-secondary-rp text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            RakshaPath delivers elite penetration testing and security
            intelligence to protect your digital assets from evolving threats.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Discover Solutions — disabled, no other pages active */}
            <button
              type="button"
              disabled
              data-ocid="hero.primary_button"
              className="px-8 py-3.5 bg-blue-accent text-white font-semibold rounded-full text-sm opacity-40 cursor-not-allowed"
            >
              Discover Solutions
            </button>
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("contact-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="hero.secondary_button"
              className="px-8 py-3.5 bg-orange-accent text-white font-semibold rounded-full orange-glow
                hover:bg-orange-500 hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] transition-all duration-300 text-sm"
            >
              Initialize Engagement
            </button>
          </div>

          {/* Glowing orbs */}
          <div className="mt-20 relative h-24 pointer-events-none">
            <div className="absolute left-[20%] top-4 w-3 h-3 rounded-full bg-blue-accent animate-glow-pulse" />
            <div className="absolute left-[50%] top-0 w-2 h-2 rounded-full bg-orange-accent animate-pulse-slow" />
            <div className="absolute right-[25%] top-6 w-4 h-4 rounded-full bg-blue-accent/60 animate-float" />
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section
        className="relative z-10 border-y border-white/[0.06]"
        data-ocid="stats.section"
      >
        <div className="glass">
          <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`text-center py-2 ${
                  stats.indexOf(stat) < stats.length - 1
                    ? "md:border-r border-white/[0.06]"
                    : ""
                }`}
              >
                <div
                  className="font-mono font-bold text-2xl md:text-3xl text-blue-accent"
                  style={{ textShadow: "0 0 20px rgba(59,130,246,0.5)" }}
                >
                  {stat.value}
                </div>
                <div className="text-secondary-rp text-xs mt-1 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section
        className="relative z-10 py-24 px-4"
        data-ocid="services.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-label">SERVICES</span>
            <h2 className="section-title mt-2">Our Core Specialties</h2>
            <div className="section-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <div
                key={svc.title}
                className="glass-card dual-glow-border p-6 group hover:scale-[1.02] hover:shadow-card-hover transition-all duration-300 flex flex-col"
                data-ocid={`services.item.${idx + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-accent/10 flex items-center justify-center mb-4 group-hover:bg-blue-accent/20 transition-colors">
                  <svc.icon size={24} className="text-blue-accent" />
                </div>
                <h3 className="font-jakarta font-bold text-sm uppercase tracking-widest text-primary-rp mb-2">
                  {svc.title}
                </h3>
                <p className="text-secondary-rp text-sm leading-relaxed mb-4">
                  {svc.description}
                </p>

                {/* Divider */}
                <div className="w-full h-px bg-white/[0.06] mb-4" />

                {/* Highlights */}
                <ul className="space-y-2 mt-auto">
                  {svc.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <ChevronRight
                        size={13}
                        className="text-blue-accent shrink-0 mt-0.5"
                      />
                      <span className="text-xs text-secondary-rp leading-snug">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY RAKSHAPATH ─── */}
      <section
        className="relative z-10 py-24 px-4 border-t border-white/[0.04]"
        data-ocid="why.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-label">DIFFERENTIATORS</span>
            <h2 className="section-title mt-2">Why RakshaPath?</h2>
            <div className="section-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyCards.map((card, idx) => (
              <div
                key={card.title}
                className="text-center glass-card p-8 group hover:scale-[1.02] transition-all duration-300"
                data-ocid={`why.item.${idx + 1}`}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-accent/20 to-orange-accent/20 flex items-center justify-center mx-auto mb-5 group-hover:shadow-blue-glow transition-all">
                  <card.icon size={28} className="text-blue-accent" />
                </div>
                <h3 className="font-jakarta font-bold text-lg text-primary-rp mb-3">
                  {card.title}
                </h3>
                <p className="text-secondary-rp text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TRUSTED BY ─── */}
      <section className="relative z-10 py-16 px-4 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                label: "Global Clientele",
                value: "Fortune 500 & Startups",
              },
              {
                icon: Lock,
                label: "Compliance Ready",
                value: "SOC2, ISO 27001, PCI-DSS",
              },
              {
                icon: TrendingUp,
                label: "Threat Coverage",
                value: "OWASP, MITRE ATT&CK, CVE",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 glass-card p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-accent/10 flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-orange-accent" />
                </div>
                <div>
                  <div className="text-secondary-rp text-xs uppercase tracking-wider">
                    {item.label}
                  </div>
                  <div className="text-primary-rp font-semibold text-sm">
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── METHODOLOGY ─── */}
      <section
        className="relative z-10 py-24 px-4 border-t border-white/[0.06]"
        data-ocid="methodology.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-label">HOW WE WORK</span>
            <h2 className="section-title mt-2">Engagement Methodology</h2>
            <div className="section-divider mx-auto" />
            <p className="text-secondary-rp mt-4 text-sm max-w-xl mx-auto">
              Every RakshaPath engagement follows a rigorous, battle-tested
              process — transparent at every step.
            </p>
          </div>

          {/* Timeline — vertical on mobile, 3-column grid on desktop */}
          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-accent/30 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {methodologySteps.map((step, idx) => (
                <div
                  key={step.number}
                  className="relative group"
                  data-ocid={`methodology.item.${idx + 1}`}
                >
                  {/* Vertical connector line (mobile/tablet) */}
                  {idx < methodologySteps.length - 1 && (
                    <div className="lg:hidden absolute left-[1.625rem] top-[3.5rem] w-px h-[calc(100%+2rem)] bg-gradient-to-b from-blue-accent/30 to-transparent" />
                  )}

                  <div className="glass-card p-6 h-full hover:scale-[1.02] transition-all duration-300 flex flex-col">
                    {/* Step number + icon row */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative shrink-0">
                        {/* Outer ring */}
                        <div className="w-13 h-13 w-[3.25rem] h-[3.25rem] rounded-full border border-blue-accent/30 bg-blue-accent/5 flex items-center justify-center group-hover:border-blue-accent/60 transition-colors">
                          <span
                            className="font-mono font-bold text-sm text-orange-accent"
                            style={{
                              textShadow: "0 0 12px rgba(249,115,22,0.6)",
                            }}
                          >
                            {step.number}
                          </span>
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-blue-accent/10 flex items-center justify-center group-hover:bg-blue-accent/20 transition-colors">
                        <step.icon size={16} className="text-blue-accent" />
                      </div>
                    </div>

                    <h3 className="font-jakarta font-bold text-sm uppercase tracking-widest text-primary-rp mb-2">
                      {step.title}
                    </h3>
                    <p className="text-secondary-rp text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT / FOOTER ─── */}
      <section
        id="contact-section"
        className="relative z-10 py-24 px-4 border-t border-white/[0.06]"
        data-ocid="contact.section"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">SECURE ASSESSMENT</span>
            <h2 className="section-title mt-2">Initialize Engagement</h2>
            <div className="section-divider mx-auto" />
            <p className="text-secondary-rp mt-4 text-sm">
              Submit your assessment request through our secure intake form. Our
              team will be in touch shortly.
            </p>
          </div>

          {submitted ? (
            <div
              className="glass-card p-10 text-center"
              data-ocid="contact.success_state"
            >
              <CheckCircle size={52} className="text-green-400 mx-auto mb-4" />
              <h3 className="font-jakarta font-bold text-xl text-primary-rp mb-2">
                Engagement Request Received
              </h3>
              <p className="text-secondary-rp text-sm">
                Our security team will contact you shortly. All communications
                are encrypted end-to-end.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 space-y-5"
              data-ocid="contact.modal"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs uppercase tracking-widest text-secondary-rp mb-2 font-mono"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    data-ocid="contact.input"
                    placeholder="John Doe"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-primary-rp
                      placeholder:text-secondary-rp/50 focus:outline-none focus:border-blue-accent/60 focus:bg-white/[0.06]
                      transition-all duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="emailField"
                    className="block text-xs uppercase tracking-widest text-secondary-rp mb-2 font-mono"
                  >
                    Email *
                  </label>
                  <input
                    id="emailField"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    data-ocid="contact.input"
                    placeholder="security@company.com"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-primary-rp
                      placeholder:text-secondary-rp/50 focus:outline-none focus:border-blue-accent/60 focus:bg-white/[0.06]
                      transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-xs uppercase tracking-widest text-secondary-rp mb-2 font-mono"
                >
                  Company / Organization *
                </label>
                <input
                  id="company"
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, company: e.target.value }))
                  }
                  data-ocid="contact.input"
                  placeholder="Acme Corporation"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-primary-rp
                    placeholder:text-secondary-rp/50 focus:outline-none focus:border-blue-accent/60 focus:bg-white/[0.06]
                    transition-all duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="engagementType"
                  className="block text-xs uppercase tracking-widest text-secondary-rp mb-2 font-mono"
                >
                  Engagement Type *
                </label>
                <select
                  id="engagementType"
                  value={formData.engagementType}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      engagementType: e.target.value as EngagementType,
                    }))
                  }
                  data-ocid="contact.select"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-primary-rp
                    focus:outline-none focus:border-blue-accent/60 transition-all duration-200 cursor-pointer"
                >
                  <option value={EngagementType.web} className="bg-[#0d1220]">
                    Web Pentesting
                  </option>
                  <option value={EngagementType.api} className="bg-[#0d1220]">
                    API Pentesting
                  </option>
                  <option
                    value={EngagementType.mobile}
                    className="bg-[#0d1220]"
                  >
                    Mobile Pentesting
                  </option>
                  <option
                    value={EngagementType.ai_llm}
                    className="bg-[#0d1220]"
                  >
                    AI/LLM Pentesting
                  </option>
                  <option
                    value={EngagementType.redTeam}
                    className="bg-[#0d1220]"
                  >
                    Red Teaming
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="projectDetails"
                  className="block text-xs uppercase tracking-widest text-secondary-rp mb-2 font-mono"
                >
                  Project Details
                </label>
                <textarea
                  id="projectDetails"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  data-ocid="contact.textarea"
                  placeholder="Describe your environment, scope, and any specific security concerns..."
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm text-primary-rp
                    placeholder:text-secondary-rp/50 focus:outline-none focus:border-blue-accent/60 focus:bg-white/[0.06]
                    transition-all duration-200 resize-none"
                />
              </div>

              {submitMutation.isError && (
                <div
                  className="flex items-center gap-2 text-red-400 text-sm"
                  data-ocid="contact.error_state"
                >
                  <AlertTriangle size={16} />
                  <span>Submission failed. Please try again.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitMutation.isPending}
                data-ocid="contact.submit_button"
                className="w-full py-4 bg-orange-accent text-white font-bold text-sm uppercase tracking-widest rounded-full
                  orange-glow hover:bg-orange-500 hover:shadow-[0_0_40px_rgba(249,115,22,0.5)]
                  disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {submitMutation.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Encrypting & Transmitting...
                  </span>
                ) : (
                  "Request Secure Assessment"
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="relative z-10 border-t border-white/[0.06] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield size={22} className="text-blue-accent" />
                <span className="font-jakarta font-bold text-base text-primary-rp">
                  Raksha<span className="text-orange-accent">Path</span>
                </span>
              </div>
              <p className="text-secondary-rp text-sm leading-relaxed mb-4">
                Guiding you to a safer digital world. Elite cybersecurity
                assessments for the modern threat landscape.
              </p>
              <p className="text-secondary-rp/60 text-xs font-mono">
                📍 Kolkata, India
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="section-label mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-secondary-rp">
                {[
                  "Web Pentesting",
                  "API Security",
                  "Mobile Pentesting",
                  "AI/LLM Pentesting",
                  "Red Teaming",
                ].map((s) => (
                  <li key={s}>
                    <span className="hover:text-orange-accent cursor-pointer transition-colors">
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="section-label mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-secondary-rp">
                <li>
                  <a
                    href="mailto:contact@rakshapath.com"
                    className="hover:text-orange-accent transition-colors font-mono"
                  >
                    contact@rakshapath.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-secondary-rp/60 text-xs font-mono">
              © {new Date().getFullYear()} RakshaPath. All rights reserved. |
              Securing the Digital Frontier.
            </p>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-rp/50 text-xs hover:text-secondary-rp/80 transition-colors"
            >
              Built with ♥ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
