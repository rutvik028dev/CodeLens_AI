
import { Link } from "react-router-dom";

const features = [
  ["Code submission", "Paste or upload source files."],
  ["AI code analysis", "Find bugs and potential risks."],
  ["Line highlighting", "Locate problematic code sections."],
  ["Clear explanations", "Understand why issues occur."],
  ["Suggested fixes", "Get improved code suggestions."],
  ["Quality scoring", "Track your code quality."],
];

const steps = [
  ["Submit", "Paste or upload your code."],
  ["Analyze", "AI reviews your source code."],
  ["Improve", "Review issues and apply fixes."],
];

const languages = [
  "Python", "JavaScript", "TypeScript", "Java", "C++"
];

function PrimaryButton() {
  return (
    <Link
      to="/workspace"
      className="inline-flex items-center justify-center rounded-lg bg-primary-dark px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#065F46]"
    >
      Start Analyzing
    </Link>
  );
}

function FeatureCard({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-border bg-white p-6">
      <span className="text-sm font-bold text-primary-dark">
        {String(number).padStart(2, "0")}
      </span>
      <h3 className="text-xl font-semibold text-text-primary">
        {title}
      </h3>
      <p className="text-[15px] text-text-secondary">
        {description}
      </p>
    </article>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-text-primary">

      {/* Navigation */}
      <header className="bg-white">
        <nav className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-5 lg:px-24">
          <Link
            to="/"
            className="text-[25px] font-bold text-primary-dark"
          >
            CodeLens AI
          </Link>

          <div className="flex items-center gap-8">
            <a
              href="#features"
              className="hidden text-[15px] text-text-secondary hover:text-primary-dark md:block"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="hidden text-[15px] text-text-secondary hover:text-primary-dark md:block"
            >
              How it works
            </a>

            <PrimaryButton />
          </div>
        </nav>
      </header>

      <main className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 xl:px-0">

        {/* Hero section */}
        <section className="flex flex-col items-center gap-[18px] pb-12 pt-16 text-center">
          <span className="text-[13px] font-bold text-primary-dark">
            AI-POWERED CODE INTELLIGENCE
          </span>

          <h1 className="text-4xl font-bold leading-tight md:text-[64px]">
            Write better code.
            <span className="mt-3 block text-primary-dark">
              Build with confidence.
            </span>
          </h1>

          <p className="max-w-2xl text-base text-text-secondary md:text-[19px]">
            Detect bugs, understand errors and improve your code with AI.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <PrimaryButton />

            <Link
              to="/workspace?sample=true"
              className="rounded-lg border border-border bg-white px-6 py-3.5 text-[15px] font-semibold transition hover:bg-slate-100"
            >
              Try sample code
            </Link>
          </div>
        </section>

        {/* Product preview */}
        <section className="mx-auto grid w-full max-w-[1110px] grid-cols-1 items-center gap-4 rounded-2xl border border-border bg-white p-4 md:grid-cols-2">

          <div className="flex flex-col gap-4 overflow-x-auto rounded-[10px] bg-background p-5 md:p-7">
            <p className="text-[15px] font-semibold">
              main.py / Python
            </p>

            <div className="space-y-4 whitespace-pre font-mono text-sm md:text-lg">
              <p>{"1   def divide(a, b):"}</p>
              <p className="text-red-600">
                {"2       return a / b"}
              </p>
              <p className="text-text-secondary">3</p>
              <p>{"4   divide(10, 0)"}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 p-5 md:p-7">
            <p className="text-[13px] font-bold text-text-secondary">
              CODE QUALITY SCORE
            </p>

            <p className="text-[42px] font-bold text-primary-dark">
              68 / 100
            </p>

            <p className="text-[17px] font-semibold text-red-600">
              High severity • Division by zero
            </p>

            <p className="text-[15px] text-text-secondary">
              Validate the denominator before dividing.
            </p>
          </div>
        </section>

        {/* Supported languages */}
        <section className="flex flex-col items-center gap-4 py-10 text-center">
          <p className="text-[13px] font-semibold text-text-secondary">
            BUILT FOR YOUR FAVORITE LANGUAGES
          </p>

          <div className="flex flex-wrap justify-center gap-x-14 gap-y-5">
            {languages.map((language) => (
              <span
                key={language}
                className="text-xl font-semibold"
              >
                {language}
              </span>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-8 py-12">
          <h2 className="mb-6 text-center text-3xl font-bold md:text-[34px]">
            Everything you need to improve your code
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, description], index) => (
              <FeatureCard
                key={title}
                number={index + 1}
                title={title}
                description={description}
              />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-8 py-10">
          <h2 className="mb-6 text-center text-3xl font-bold md:text-[34px]">
            From code to clarity in three steps
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map(([title, description], index) => (
              <FeatureCard
                key={title}
                number={index + 1}
                title={title}
                description={description}
              />
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="flex flex-col items-center gap-4 rounded-2xl bg-primary-light px-6 py-12 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to improve your code?
          </h2>

          <p className="text-[17px] text-text-secondary">
            Start with a snippet. No account required.
          </p>

          <PrimaryButton />
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 py-8">
          <span className="text-xl font-bold text-primary-dark">
            CodeLens AI
          </span>

          <span className="text-sm text-text-secondary">
            Analyze. Understand. Improve.
          </span>
        </footer>

      </main>
    </div>
  );
}
