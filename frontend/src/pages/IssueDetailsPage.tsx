
import { Link, useParams, useLocation } from "react-router-dom";
import Editor from "@monaco-editor/react";

import {
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
  Code2,
  ArrowRight,
} from "lucide-react";

import type { AnalysisResult } from "../types/analysis";

const severityColors = {
  Critical: "bg-red-100 text-red-900",
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-sky-50 text-sky-600",
};

export default function IssueDetailsPage() {
  const { id } = useParams();
  const location = useLocation();

  const result = location.state?.result as
    | AnalysisResult
    | undefined;

  const issue = result?.issues.find(
    (item) => item.id === id
  );

  if (!result || !issue) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">

        <AlertTriangle
          size={48}
          className="text-amber-500"
        />

        <h1 className="mt-5 text-2xl font-bold">
          Issue Not Found
        </h1>

        <p className="mt-3 text-text-secondary">
          Generate an analysis report to view issue details.
        </p>

        <Link
          to={result ? "/results" : "/workspace"}
          state={result ? { result } : undefined}
          className="mt-6 rounded-lg bg-primary-dark px-6 py-3 font-semibold text-white"
        >
          {result ? "Back to Results" : "Go to Workspace"}
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary">

      {/* Header */}
      <header className="border-b border-border bg-white px-8 py-5">

        <Link
          to="/"
          className="text-2xl font-bold text-primary-dark"
        >
          CodeLens AI
        </Link>

      </header>

      <main className="mx-auto max-w-[1200px] px-5 py-8">

        <Link
          to="/results"
          state={{ result }}
          className="flex items-center gap-2 text-sm text-text-secondary"
        >
          <ArrowLeft size={18} />
          Back to Results
        </Link>

        {/* Issue information */}
        <section className="mt-6 rounded-xl border border-border bg-white p-6">

          <div className="flex flex-wrap items-center gap-3">

            <span
              className={`rounded-full px-3 py-1 text-sm font-semibold ${severityColors[issue.severity]}`}
            >
              {issue.severity} Severity
            </span>

            <span className="text-sm text-text-secondary">
              {issue.category} • Line {issue.line}
            </span>

          </div>

          <h1 className="mt-4 text-3xl font-bold">
            {issue.title}
          </h1>

          <p className="mt-3 font-mono text-sm text-text-secondary">
            {result.fileName}
          </p>

          <p className="mt-4 leading-relaxed text-text-secondary">
            {issue.explanation}
          </p>

        </section>

        {/* Impact and recommendation */}
        <section className="mt-6 grid gap-5 md:grid-cols-2">

          <article className="rounded-xl border border-border bg-white p-6">

            <div className="flex items-center gap-3">

              <AlertTriangle className="text-red-600" />

              <h2 className="text-xl font-semibold">
                Why it matters
              </h2>

            </div>

            <p className="mt-4 leading-relaxed text-text-secondary">
              {issue.impact}
            </p>

          </article>

          <article className="rounded-xl border border-border bg-white p-6">

            <div className="flex items-center gap-3">

              <Lightbulb className="text-primary-dark" />

              <h2 className="text-xl font-semibold">
                Recommended solution
              </h2>

            </div>

            <p className="mt-4 leading-relaxed text-text-secondary">
              {issue.recommendation}
            </p>

          </article>

        </section>

        {/* Original and improved code */}
        <section className="mt-6 grid gap-5 lg:grid-cols-2">

          <article className="min-w-0 overflow-hidden rounded-xl border border-red-200 bg-white">

            <div className="flex items-center gap-2 bg-red-50 p-4 font-semibold text-red-700">

              <Code2 size={20} />
              Problematic Code

            </div>

            <Editor
              height="250px"
              language={result.language}
              value={issue.original}
              theme="vs"
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "JetBrains Mono, monospace",
                automaticLayout: true,
                scrollBeyondLastLine: false,
                wordWrap: "on",
                lineNumbers: "off",
              }}
            />

          </article>

          <article className="min-w-0 overflow-hidden rounded-xl border border-emerald-200 bg-white">

            <div className="flex items-center gap-2 bg-primary-light p-4 font-semibold text-primary-dark">

              <Code2 size={20} />
              Suggested Fix

            </div>

            <Editor
              height="250px"
              language={result.language}
              value={issue.improved}
              theme="vs"
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "JetBrains Mono, monospace",
                automaticLayout: true,
                scrollBeyondLastLine: false,
                wordWrap: "on",
                lineNumbers: "off",
              }}
            />

          </article>

        </section>

        <p className="mt-5 text-sm text-text-secondary">
          AI-generated recommendation. Review and test the
          suggested fix before using it.
        </p>

        <div className="mt-6 flex justify-end">

          <Link
            to="/comparison"
            state={{ result }}
            className="flex items-center gap-3 rounded-lg bg-primary-dark px-6 py-3 font-semibold text-white"
          >
            View Full Improved Code
            <ArrowRight size={18} />
          </Link>

        </div>

      </main>
    </div>
  );
}
