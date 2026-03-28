import {
  Building2,
  Mail,
  MessageSquare,
  RefreshCw,
  Shield,
  User,
} from "lucide-react";
import type { ContactSubmission } from "../backend";
import { EngagementType } from "../backend";
import { useContactSubmissions } from "../hooks/useQueries";

const engagementLabels: Record<EngagementType, string> = {
  [EngagementType.web]: "Web Pentesting",
  [EngagementType.api]: "API Pentesting",
  [EngagementType.mobile]: "Mobile Pentesting",
  [EngagementType.ai_llm]: "AI/LLM Pentesting",
  [EngagementType.redTeam]: "Red Teaming",
};

function SubmissionCard({
  submission,
  index,
}: { submission: ContactSubmission; index: number }) {
  return (
    <div
      className="glass-card p-6 border border-blue-accent/20 hover:border-blue-accent/40 transition-all duration-300 group"
      data-ocid={`admin.item.${index}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-accent/10 flex items-center justify-center shrink-0 group-hover:bg-blue-accent/20 transition-colors">
            <Shield size={18} className="text-blue-accent" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-jakarta font-bold text-primary-rp text-sm">
                {submission.name}
              </span>
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <Mail size={11} className="text-secondary-rp/60" />
              <span className="font-mono text-xs text-secondary-rp/70">
                {submission.email}
              </span>
            </div>
          </div>
        </div>
        <div className="shrink-0">
          <span
            className="font-mono text-xs text-blue-accent bg-blue-accent/10 border border-blue-accent/20 px-2.5 py-1 rounded-full"
            style={{ textShadow: "0 0 10px rgba(59,130,246,0.4)" }}
          >
            #{String(submission.id)}
          </span>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Building2 size={13} className="text-orange-accent/70 shrink-0" />
          <div>
            <div className="text-[10px] uppercase tracking-widest text-secondary-rp/50 font-mono mb-0.5">
              Company
            </div>
            <div className="text-primary-rp text-sm font-semibold">
              {submission.company}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <User size={13} className="text-orange-accent/70 shrink-0" />
          <div>
            <div className="text-[10px] uppercase tracking-widest text-secondary-rp/50 font-mono mb-0.5">
              Engagement Type
            </div>
            <div className="inline-flex items-center">
              <span className="text-orange-accent text-sm font-semibold">
                {engagementLabels[submission.engagementType] ??
                  submission.engagementType}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Message */}
      {submission.message && (
        <div className="border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-1.5 mb-2">
            <MessageSquare size={12} className="text-secondary-rp/50" />
            <span className="text-[10px] uppercase tracking-widest text-secondary-rp/50 font-mono">
              Project Details
            </span>
          </div>
          <p className="text-secondary-rp text-sm leading-relaxed line-clamp-3">
            {submission.message}
          </p>
        </div>
      )}
    </div>
  );
}

export default function AdminView() {
  const {
    data: submissions,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useContactSubmissions();

  return (
    <main className="bg-midnight min-h-screen pt-20">
      <div className="max-w-5xl mx-auto px-4 py-12" data-ocid="admin.section">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-px bg-blue-accent/60" />
            <span className="section-label text-[11px] text-secondary-rp">
              ADMIN PANEL
            </span>
            <div className="w-8 h-px bg-blue-accent/60" />
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1
                className="font-jakarta font-extrabold text-3xl md:text-4xl uppercase text-primary-rp"
                style={{ textShadow: "0 0 30px rgba(59,130,246,0.2)" }}
              >
                Engagement{" "}
                <span
                  className="text-blue-accent"
                  style={{ textShadow: "0 0 20px rgba(59,130,246,0.5)" }}
                >
                  Submissions
                </span>
              </h1>
              <p className="text-secondary-rp text-sm mt-2">
                All incoming assessment requests from the public intake form.
              </p>
            </div>
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              data-ocid="admin.secondary_button"
              className="shrink-0 flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-lg
                text-secondary-rp text-sm hover:border-blue-accent/40 hover:text-primary-rp hover:bg-white/[0.07]
                disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <RefreshCw
                size={14}
                className={isFetching ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-10" />

        {/* Loading state */}
        {isLoading && (
          <div
            className="flex flex-col items-center justify-center py-24"
            data-ocid="admin.loading_state"
          >
            <div className="w-10 h-10 border-2 border-blue-accent/30 border-t-blue-accent rounded-full animate-spin mb-4" />
            <p className="text-secondary-rp text-sm font-mono">
              Fetching submissions...
            </p>
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div
            className="glass-card p-8 text-center border border-red-500/20"
            data-ocid="admin.error_state"
          >
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <Shield size={22} className="text-red-400" />
            </div>
            <p className="text-primary-rp font-semibold mb-1">
              Failed to load submissions
            </p>
            <p className="text-secondary-rp text-sm">
              Check your connection or try refreshing.
            </p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && submissions?.length === 0 && (
          <div
            className="glass-card p-16 text-center border border-white/[0.06]"
            data-ocid="admin.empty_state"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-accent/10 flex items-center justify-center mx-auto mb-5">
              <Shield size={28} className="text-blue-accent/50" />
            </div>
            <h3 className="font-jakarta font-bold text-lg text-primary-rp mb-2">
              No Submissions Yet
            </h3>
            <p className="text-secondary-rp text-sm">
              Engagement requests submitted via the intake form will appear
              here.
            </p>
          </div>
        )}

        {/* Submissions grid */}
        {!isLoading && !isError && submissions && submissions.length > 0 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-secondary-rp/60">
                {submissions.length} submission
                {submissions.length !== 1 ? "s" : ""} found
              </span>
            </div>
            {submissions.map((submission, i) => (
              <SubmissionCard
                key={String(submission.id)}
                submission={submission}
                index={i + 1}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
