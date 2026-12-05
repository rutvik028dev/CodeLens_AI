
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

import {
  Code2,
  ShieldCheck,
  Sparkles,
  Loader2,
  Gauge,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

import { analyzeCode } from "../services/analysisService";

import type {
  AnalysisRequest,
  AnalysisResult,
} from "../types/analysis";

const stages = [
  { title: "Review source code", icon: Code2 },
  { title: "Identify bugs and security risks", icon: ShieldCheck },
  { title: "Generate AI recommendations", icon: Sparkles },
  { title: "Calculate quality score", icon: Gauge },
];

export default function AnalysisLoadingPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const input = location.state as AnalysisRequest | null;

  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  const requestRef = useRef<{
    attempt: number;
    promise: Promise<AnalysisResult>;
  } | null>(null);

  useEffect(() => {
    if (!input?.code?.trim()) {
      navigate("/workspace", { replace: true });
      return;
    }

    let active = true;

    // Prevent duplicate requests during React StrictMode.
    if (
      !requestRef.current ||
      requestRef.current.attempt !== attempt
    ) {
      requestRef.current = {
        attempt,
        promise: analyzeCode(input),
      };
    }

    requestRef.current.promise
      .then((result) => {
        if (!active) return;

        navigate("/results", {
          replace: true,
          state: { result },
        });
      })
      .catch((err: unknown) => {
        if (!active) return;

        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
            (err.code === "ECONNABORTED"
              ? "Analysis timed out. Please try again."
              : "Unable to connect to the analysis server.")
          );
        } else {
          setError("Analysis failed. Please try again.");
        }
      });

    return () => {
      active = false;
    };
  }, [input, navigate, attempt]);

  const handleBack = () => {
    navigate("/workspace", {
      replace: true,
      state: input,
    });
  };

  const handleRetry = () => {
    setError("");
    setAttempt((previous) => previous + 1);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">

      <header className="border-b border-border bg-white px-8 py-5">
        <h1 className="text-2xl font-bold text-primary-dark">
          CodeLens AI
        </h1>
      </header>

      <main className="flex min-h-[85vh] items-center justify-center px-5 py-10">

        <section className="w-full max-w-xl rounded-2xl border border-border bg-white p-8 shadow-sm md:p-12">

          {error ? (
            <div className="text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
                <AlertCircle
                  size={40}
                  className="text-red-600"
                />
              </div>

              <h2 className="mt-6 text-2xl font-bold">
                Analysis Failed
              </h2>

              <p
                role="alert"
                className="mt-3 text-text-secondary"
              >
                {error}
              </p>

              <button
                onClick={handleRetry}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-dark px-5 py-3 font-semibold text-white"
              >
                <RefreshCw size={18} />
                Try Again
              </button>

              <button
                onClick={handleBack}
                className="mt-4 flex w-full items-center justify-center gap-2 text-sm text-text-secondary"
              >
                <ArrowLeft size={18} />
                Back to Workspace
              </button>

            </div>
          ) : (
            <>
              <div className="flex flex-col items-center text-center">

                <div className="rounded-full bg-primary-light p-6">
                  <Loader2
                    size={42}
                    className="animate-spin text-primary-dark"
                  />
                </div>

                <h2 className="mt-6 text-3xl font-bold">
                  Analyzing your code
                </h2>

                <p className="mt-3 text-text-secondary">
                  Gemini AI is reviewing your source code.
                  This may take a moment.
                </p>

                <span className="mt-4 rounded-full bg-primary-light px-4 py-1.5 text-xs font-medium text-primary-dark">
                  Powered by Gemini AI
                </span>

                <p className="mt-4 font-mono text-sm text-text-secondary">
                  {input?.fileName}
                </p>

              </div>

              {/* Indeterminate progress */}
              <div className="mt-8 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-full animate-pulse rounded-full bg-primary" />
              </div>

              <div className="mt-8 space-y-4">

                {stages.map((stage) => (
                  <div
                    key={stage.title}
                    className="flex items-center gap-4 rounded-xl border border-border p-4"
                  >
                    <stage.icon
                      size={22}
                      className="text-primary-dark"
                    />

                    <span className="flex-1 text-sm font-medium">
                      {stage.title}
                    </span>
                  </div>
                ))}

              </div>

              <p className="mt-5 text-center text-xs text-text-secondary">
                Waiting for the AI analysis response.
              </p>

              <button
                onClick={handleBack}
                className="mt-6 w-full text-sm font-medium text-text-secondary hover:text-primary-dark"
              >
                Back to Workspace
              </button>
            </>
          )}

        </section>
      </main>
    </div>
  );
}
