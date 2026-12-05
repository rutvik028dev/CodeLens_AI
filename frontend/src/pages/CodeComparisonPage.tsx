
import { useState } from "react";
import { DiffEditor } from "@monaco-editor/react";
import { Link, useLocation } from "react-router-dom";

import {
  ArrowLeft,
  Copy,
  Download,
  RefreshCw,
  Check,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

import type { AnalysisResult } from "../types/analysis";

const extensions: Record<string, string> = {
  python: "py",
  javascript: "js",
  typescript: "ts",
  java: "java",
  cpp: "cpp",
};

export default function CodeComparisonPage() {
  const location = useLocation();

  const result = location.state?.result as
    | AnalysisResult
    | undefined;

  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  if (!result) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">

        <AlertTriangle
          size={48}
          className="text-amber-500"
        />

        <h1 className="mt-5 text-2xl font-bold">
          No Comparison Available
        </h1>

        <p className="mt-3 text-text-secondary">
          Analyze your source code to generate improvements.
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

  const originalCode = result.originalCode;
  const improvedCode = result.improvedCode;

  const extension = extensions[result.language] || "txt";

  const baseName = result.fileName
    .replace(/^.*[\\/]/, "")
    .replace(/\.[^.]+$/, "")
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_");

  const improvedFileName =
    result.language === "java"
      ? `${baseName || "Main"}.java`
      : `${baseName || "main"}_improved.${extension}`;

  const hasImprovedCode = improvedCode.trim().length > 0;

  // Copy improved code
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(improvedCode);

      setCopied(true);
      setError("");

      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy code.");
    }
  };

  // Download improved source code
  const handleDownload = () => {
    const blob = new Blob([improvedCode], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = improvedFileName;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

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

      <main className="mx-auto max-w-[1440px] px-5 py-8 lg:px-10">

        <Link
          to="/results"
          state={{ result }}
          className="flex items-center gap-2 text-sm text-text-secondary"
        >
          <ArrowLeft size={18} />
          Back to Results
        </Link>

        {/* Page heading */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

          <div>

            <h1 className="text-3xl font-bold">
              Code Comparison
            </h1>

            <p className="mt-2 text-text-secondary">
              Compare your original code with AI-suggested improvements.
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={handleCopy}
              disabled={!hasImprovedCode}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
            >

              {copied
                ? <Check size={18} />
                : <Copy size={18} />
              }

              {copied ? "Copied!" : "Copy Improved Code"}

            </button>

            <button
              onClick={handleDownload}
              disabled={!hasImprovedCode}
              className="flex items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
            >
              <Download size={18} />
              Download Code
            </button>

          </div>

        </div>

        {error && (
          <p role="alert" className="mt-3 text-red-600">
            {error}
          </p>
        )}

        {/* Summary cards */}
        <section className="mt-6 grid gap-4 sm:grid-cols-3">

          {[
            [
              "Suggested Fixes",
              String(result.statistics.suggestedFixes),
            ],
            [
              "Original Quality Score",
              `${result.score}/100`,
            ],
            [
              "Code Status",
              "AI Suggested",
            ],
          ].map(([title, value]) => (

            <article
              key={title}
              className="rounded-xl border border-border bg-white p-5"
            >

              <p className="text-sm text-text-secondary">
                {title}
              </p>

              <p className="mt-2 text-xl font-bold text-primary-dark">
                {value}
              </p>

            </article>

          ))}

        </section>

        {/* File information */}
        <div className="mt-6 flex flex-wrap items-center gap-3">

          <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary-dark">
            AI Generated
          </span>

          <span className="font-mono text-sm">
            {result.fileName}
          </span>

          <span className="text-sm capitalize text-text-secondary">
            {result.language}
          </span>

        </div>

        {/* Monaco Diff Editor */}
        <section className="mt-4 overflow-hidden rounded-xl border border-border bg-white">

          <div className="grid grid-cols-2 border-b border-border">

            <div className="bg-red-50 p-4 font-semibold text-red-700">
              Original Code
            </div>

            <div className="bg-primary-light p-4 font-semibold text-primary-dark">
              Improved Code
            </div>

          </div>

          <DiffEditor
            height="500px"
            language={result.language}
            original={originalCode}
            modified={improvedCode}
            theme="vs"
            options={{
              readOnly: true,
              originalEditable: false,
              renderSideBySide: true,
              useInlineViewWhenSpaceIsLimited: true,
              automaticLayout: true,
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "JetBrains Mono, monospace",
              scrollBeyondLastLine: false,
              wordWrap: "on",
            }}
          />

        </section>

        {/* Improvements */}
        <section className="mt-6 rounded-xl border border-border bg-white p-6">

          <div className="flex items-center gap-3">

            <Sparkles className="text-primary-dark" />

            <h2 className="text-xl font-bold">
              Summary of Improvements
            </h2>

          </div>

          {result.improvements.length > 0 ? (

            <ul className="mt-5 space-y-3 text-sm text-text-secondary">

              {result.improvements.map((item, index) => (

                <li
                  key={index}
                  className="flex items-start gap-3"
                >

                  <Check
                    size={18}
                    className="shrink-0 text-primary-dark"
                  />

                  {item}

                </li>

              ))}

            </ul>

          ) : (

            <p className="mt-4 text-sm text-text-secondary">
              No additional improvements were reported.
            </p>

          )}

          <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">

            AI-generated code has not been executed or tested.
            Review the changes before using them.

          </div>

        </section>

        {/* Reanalyze improved code */}
        <div className="mt-6 flex justify-end">

          {hasImprovedCode && (

            <Link
              to="/workspace"
              state={{
                code: improvedCode,
                language: result.language,
                fileName: improvedFileName,
              }}
              className="flex items-center gap-3 rounded-lg bg-primary-dark px-6 py-3 font-semibold text-white"
            >

              <RefreshCw size={18} />
              Reanalyze Improved Code

            </Link>

          )}

        </div>

      </main>
    </div>
  );
}
