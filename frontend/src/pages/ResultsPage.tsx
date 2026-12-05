
import { Link, useLocation } from "react-router-dom";
import Editor from "@monaco-editor/react";
import type { OnMount } from "@monaco-editor/react";

import {
  ArrowLeft,
  Bug,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Code2,
} from "lucide-react";

import type { AnalysisResult } from "../types/analysis";

const severityColors = {
  Critical: "bg-red-100 text-red-900",
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-sky-50 text-sky-600",
};

export default function ResultsPage() {
  const location = useLocation();

  const result = location.state?.result as
    | AnalysisResult
    | undefined;

  if (!result) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">

        <AlertTriangle
          size={48}
          className="text-amber-500"
        />

        <h1 className="mt-5 text-2xl font-bold">
          No Analysis Available
        </h1>

        <p className="mt-3 text-text-secondary">
          Submit your source code to generate an analysis report.
        </p>

        <Link
          to="/workspace"
          className="mt-6 rounded-lg bg-primary-dark px-6 py-3 font-semibold text-white"
        >
          Go to Workspace
        </Link>

      </div>
    );
  }

  const metrics = [
    {
      name: "Correctness",
      score: result.metrics.correctness,
      max: 30,
    },
    {
      name: "Security",
      score: result.metrics.security,
      max: 25,
    },
    {
      name: "Readability",
      score: result.metrics.readability,
      max: 20,
    },
    {
      name: "Performance",
      score: result.metrics.performance,
      max: 15,
    },
    {
      name: "Maintainability",
      score: result.metrics.maintainability,
      max: 10,
    },
  ];

  const statistics = [
    {
      title: "Total Issues",
      value: result.statistics.totalIssues,
      icon: Bug,
      color: "text-slate-700",
    },
    {
      title: "High Severity",
      value: result.statistics.highSeverity,
      icon: AlertTriangle,
      color: "text-red-600",
    },
    {
      title: "Security Issues",
      value: result.statistics.securityIssues,
      icon: ShieldCheck,
      color: "text-emerald-600",
    },
    {
      title: "Suggested Fixes",
      value: result.statistics.suggestedFixes,
      icon: Sparkles,
      color: "text-violet-600",
    },
  ];

  const scoreColor =
    result.score >= 80
      ? "#059669"
      : result.score >= 60
      ? "#D97706"
      : "#DC2626";

  const scoreLabel =
    result.score >= 80
      ? "Good Code Quality"
      : result.score >= 60
      ? "Needs Improvement"
      : "Poor Code Quality";

  // Highlight detected issues inside Monaco Editor
  const handleEditorMount: OnMount = (editor, monaco) => {
    const model = editor.getModel();

    if (!model) return;

    const markers = result.issues
      .filter(
        (issue) =>
          issue.line >= 1 &&
          issue.line <= model.getLineCount()
      )
      .map((issue) => ({
        startLineNumber: issue.line,
        endLineNumber: issue.line,
        startColumn: 1,
        endColumn: model.getLineMaxColumn(issue.line),

        message: `${issue.title}: ${issue.description}`,

        severity:
          issue.severity === "Critical" ||
          issue.severity === "High"
            ? monaco.MarkerSeverity.Error
            : issue.severity === "Medium"
            ? monaco.MarkerSeverity.Warning
            : monaco.MarkerSeverity.Info,
      }));

    monaco.editor.setModelMarkers(
      model,
      "codelens-ai",
      markers
    );
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">

      {/* Header */}
      <header className="border-b border-border bg-white px-6 py-5 lg:px-16">
        <Link
          to="/"
          className="text-2xl font-bold text-primary-dark"
        >
          CodeLens AI
        </Link>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 py-8">

        <Link
          to="/workspace"
          state={{
            code: result.originalCode,
            language: result.language,
            fileName: result.fileName,
          }}
          className="inline-flex items-center gap-2 text-sm text-text-secondary"
        >
          <ArrowLeft size={18} />
          Back to Workspace
        </Link>

        {/* Page heading */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold">
              Analysis Results
            </h1>

            <p className="mt-2 text-text-secondary">
              Review detected issues and suggested improvements.
            </p>
          </div>

          <Link
            to="/workspace"
            className="flex items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 font-semibold text-white"
          >
            <Code2 size={18} />
            Analyze New Code
          </Link>

        </div>

        {/* Analysis information */}
        <section className="mt-6 rounded-xl border border-border bg-white p-5">

          <div className="flex flex-wrap items-center gap-3">

            <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary-dark">
              AI Analysis Completed
            </span>

            <span className="font-mono text-sm">
              {result.fileName}
            </span>

            <span className="text-sm capitalize text-text-secondary">
              {result.language}
            </span>

          </div>

          <p className="mt-4 leading-relaxed text-text-secondary">
            {result.summary}
          </p>

          <p className="mt-3 text-xs text-text-secondary">
            AI-generated assessment. Source code was not executed.
          </p>

        </section>

        {/* Statistics */}
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {statistics.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-white p-5"
            >
              <item.icon
                size={23}
                className={item.color}
              />

              <p className="mt-4 text-sm text-text-secondary">
                {item.title}
              </p>

              <p className="mt-2 text-3xl font-bold">
                {item.value}
              </p>
            </article>
          ))}

        </section>

        {/* Quality score */}
        <section className="mt-6 grid gap-6 lg:grid-cols-3">

          <article className="flex flex-col items-center justify-center rounded-xl border border-border bg-white p-8">

            <h2 className="text-lg font-semibold">
              Code Quality Score
            </h2>

            <div
              className="mt-6 flex h-44 w-44 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(${scoreColor} ${result.score}%, #E2E8F0 0)`,
              }}
            >
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">

                <span
                  className="text-5xl font-bold"
                  style={{ color: scoreColor }}
                >
                  {result.score}
                </span>

                <span className="text-sm text-text-secondary">
                  out of 100
                </span>

              </div>
            </div>

            <p
              className="mt-5 font-semibold"
              style={{ color: scoreColor }}
            >
              {scoreLabel}
            </p>

            <p className="mt-2 text-center text-xs text-text-secondary">
              Estimated by AI, not a guarantee of correctness.
            </p>

          </article>

          {/* Score breakdown */}
          <article className="rounded-xl border border-border bg-white p-6 lg:col-span-2">

            <h2 className="text-xl font-bold">
              Score Breakdown
            </h2>

            <div className="mt-6 space-y-5">

              {metrics.map((metric) => (
                <div key={metric.name}>

                  <div className="mb-2 flex justify-between text-sm">

                    <span className="font-medium">
                      {metric.name}
                    </span>

                    <span className="text-text-secondary">
                      {metric.score}/{metric.max}
                    </span>

                  </div>

                  <div className="h-2 rounded-full bg-slate-100">

                    <div
                      className="h-full rounded-full bg-primary"
                      style={{
                        width: `${(metric.score / metric.max) * 100}%`,
                      }}
                    />

                  </div>

                </div>
              ))}

            </div>

          </article>

        </section>

        {/* Source code with highlighted issues */}
        <section className="mt-6 overflow-hidden rounded-xl border border-border bg-white">

          <div className="border-b border-border p-5">

            <h2 className="text-xl font-bold">
              Source Code Analysis
            </h2>

            <p className="mt-2 text-sm text-text-secondary">
              Hover over marked code to view detected issues.
            </p>

          </div>

          <Editor
            key={result.analyzedAt}
            height="350px"
            language={result.language}
            value={result.originalCode}
            theme="vs"
            onMount={handleEditorMount}
            options={{
              readOnly: true,
              fontSize: 14,
              fontFamily: "JetBrains Mono, monospace",
              minimap: { enabled: false },
              automaticLayout: true,
              scrollBeyondLastLine: false,
              wordWrap: "on",
              lineNumbers: "on",
              renderValidationDecorations: "on",
            }}
          />

        </section>

        {/* Detected issues */}
        <section className="mt-6 rounded-xl border border-border bg-white p-6">

          <h2 className="text-xl font-bold">
            Detected Issues ({result.issues.length})
          </h2>

          {result.issues.length === 0 ? (

            <div className="mt-5 rounded-lg bg-primary-light p-5">

              <p className="font-semibold text-primary-dark">
                No issues detected by AI.
              </p>

              <p className="mt-2 text-sm text-text-secondary">
                Further testing and manual review are recommended.
              </p>

            </div>

          ) : (

            <div className="mt-5 space-y-4">

              {result.issues.map((issue) => (
                <article
                  key={issue.id}
                  className="rounded-lg border border-border p-5"
                >

                  <div className="flex flex-wrap items-center gap-3">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${severityColors[issue.severity]}`}
                    >
                      {issue.severity}
                    </span>

                    <span className="text-xs text-text-secondary">
                      Line {issue.line} • {issue.category}
                    </span>

                  </div>

                  <h3 className="mt-3 text-lg font-semibold">
                    {issue.title}
                  </h3>

                  <p className="mt-2 text-sm text-text-secondary">
                    {issue.description}
                  </p>

                  <Link
                    to={`/issues/${issue.id}`}
                    state={{ result }}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-dark"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>

                </article>
              ))}

            </div>

          )}

        </section>

        {/* Improved code */}
        <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-primary-light p-6">

          <div>
            <h2 className="text-xl font-bold">
              Improve your code with AI
            </h2>

            <p className="mt-2 text-sm text-text-secondary">
              Review suggested fixes and compare code versions.
            </p>
          </div>

          <Link
            to="/comparison"
            state={{ result }}
            className="flex items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 font-semibold text-white"
          >
            <Sparkles size={18} />
            View Improved Code
          </Link>

        </section>

      </main>
    </div>
  );
}
