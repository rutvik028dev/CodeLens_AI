
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import Editor from "@monaco-editor/react";

import {
  Link,
  useSearchParams,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  ArrowLeft,
  Upload,
  Code2,
  Trash2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const languages = [
  { label: "Python", value: "python", extension: "py" },
  { label: "JavaScript", value: "javascript", extension: "js" },
  { label: "TypeScript", value: "typescript", extension: "ts" },
  { label: "Java", value: "java", extension: "java" },
  { label: "C++", value: "cpp", extension: "cpp" },
];

const samples: Record<string, string> = {
  python: `def divide(a, b):
    return a / b

print(divide(10, 0))`,

  javascript: `function divide(a, b) {
  return a / b;
}

console.log(divide(10, 0));`,

  typescript: `function divide(a: number, b: number): number {
  return a / b;
}

console.log(divide(10, 0));`,

  java: `public class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 0;
        System.out.println(a / b);
    }
}`,

  cpp: `#include <iostream>

int main() {
    int a = 10;
    int b = 0;
    std::cout << a / b;
    return 0;
}`,
};

interface WorkspaceState {
  code?: string;
  language?: string;
  fileName?: string;
}

export default function WorkspacePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const incomingState = location.state as WorkspaceState | null;

  const initialLanguage = languages.find(
    (item) => item.value === incomingState?.language
  ) || languages[0];

  const [language, setLanguage] = useState(
    initialLanguage.value
  );

  const [code, setCode] = useState<string>(
    incomingState?.code ??
      (searchParams.get("sample") === "true"
        ? samples[initialLanguage.value]
        : "")
  );

  const [fileName, setFileName] = useState(
    incomingState?.fileName ||
      `main.${initialLanguage.extension}`
  );

  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Change programming language
  const handleLanguageChange = (value: string) => {
    setLanguage(value);

    const selected = languages.find(
      (item) => item.value === value
    );

    setFileName(`main.${selected?.extension || "txt"}`);
    setError("");
  };

  // Upload source code file
  const handleUpload = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");

    if (file.size > 100000) {
      setError("Please upload a file smaller than 100 KB.");
      event.target.value = "";
      return;
    }

    const extension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    const selected = languages.find(
      (item) => item.extension === extension
    );

    if (!selected) {
      setError("Unsupported file type.");
      event.target.value = "";
      return;
    }

    try {
      const content = await file.text();

      setCode(content);
      setLanguage(selected.value);
      setFileName(file.name);
    } catch {
      setError("Unable to read the selected file.");
    } finally {
      event.target.value = "";
    }
  };

  // Load sample code
  const handleSampleCode = () => {
    setCode(samples[language] || "");

    const selected = languages.find(
      (item) => item.value === language
    );

    setFileName(`main.${selected?.extension || "txt"}`);
    setError("");
  };

  // Clear editor
  const handleClear = () => {
    setCode("");
    setError("");
  };

  // Submit code for analysis
  const handleAnalyze = () => {
    if (!code.trim()) {
      setError("Please enter or upload source code.");
      return;
    }

    if (new TextEncoder().encode(code).length > 100000) {
      setError("Source code must be smaller than 100 KB.");
      return;
    }

    setError("");

    navigate("/analysis", {
      state: {
        code,
        language,
        fileName,
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">

      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-16">

          <Link
            to="/"
            className="text-2xl font-bold text-primary-dark"
          >
            CodeLens AI
          </Link>

          <span className="hidden text-sm text-text-secondary sm:block">
            Code Analysis Workspace
          </span>

        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 py-8 lg:px-10">

        {/* Back navigation */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary-dark"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {/* Page heading */}
        <h1 className="text-3xl font-bold md:text-4xl">
          Analyze your code
        </h1>

        <p className="mt-3 text-text-secondary">
          Paste or upload your source code to identify bugs,
          potential security risks and improvement opportunities.
        </p>

        {/* Editor container */}
        <section className="mt-8 overflow-hidden rounded-xl border border-border bg-white">

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5">

            {/* Language selection */}
            <div className="flex items-center gap-3">

              <label
                htmlFor="language"
                className="text-sm font-semibold"
              >
                Language
              </label>

              <select
                id="language"
                value={language}
                onChange={(e) =>
                  handleLanguageChange(e.target.value)
                }
                className="rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-primary"
              >
                {languages.map((item) => (
                  <option
                    key={item.value}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>

            </div>

            {/* Editor actions */}
            <div className="flex flex-wrap gap-3">

              <input
                ref={fileInputRef}
                type="file"
                accept=".py,.js,.ts,.java,.cpp"
                onChange={handleUpload}
                className="hidden"
              />

              {/* Upload button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-background"
              >
                <Upload size={17} />
                Upload File
              </button>

              {/* Sample code button */}
              <button
                onClick={handleSampleCode}
                className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-background"
              >
                <Code2 size={17} />
                Sample Code
              </button>

              {/* Clear button */}
              <button
                onClick={handleClear}
                className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={17} />
                Clear
              </button>

            </div>
          </div>

          {/* Filename */}
          <div className="flex items-center gap-2 border-b border-border bg-background px-5 py-3">

            <Code2
              size={17}
              className="text-primary-dark"
            />

            <span className="font-mono text-sm font-medium">
              {fileName}
            </span>

          </div>

          {/* Monaco Editor */}
          <Editor
            height="420px"
            language={language}
            value={code}
            theme="vs"
            onChange={(value) => {
              setCode(value || "");
              setError("");
            }}
            options={{
              fontSize: 15,
              fontFamily: "JetBrains Mono, monospace",
              minimap: { enabled: false },
              automaticLayout: true,
              scrollBeyondLastLine: false,
              wordWrap: "on",
              lineNumbers: "on",
              tabSize: 4,
              padding: { top: 16 },
            }}
          />

          {/* Editor status */}
          <div className="flex justify-between border-t border-border bg-background px-5 py-3 text-xs text-text-secondary">

            <span>
              {code ? code.split("\n").length : 0} lines
            </span>

            <span>
              {code.length} characters
            </span>

          </div>

        </section>

        {/* Error message */}
        {error && (
          <p
            role="alert"
            className="mt-4 text-sm font-medium text-red-600"
          >
            {error}
          </p>
        )}

        {/* Analyze action */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-5">

          {/* Security information */}
          <div className="flex max-w-xl items-start gap-3">

            <ShieldCheck
              size={22}
              className="shrink-0 text-primary-dark"
            />

            <p className="text-sm text-text-secondary">
              Code is reviewed without executing it.
              Avoid submitting passwords, API keys or
              confidential information.
            </p>

          </div>

          {/* Analyze button */}
          <button
            onClick={handleAnalyze}
            disabled={!code.trim()}
            className="flex items-center justify-center gap-3 rounded-lg bg-primary-dark px-8 py-3.5 font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles size={20} />
            Analyze Code
          </button>

        </div>

      </main>
    </div>
  );
}
