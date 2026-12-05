
import { z } from "zod";
import ai from "../config/gemini.js";
import { buildAnalysisPrompt } from "../prompts/analysisPrompt.js";

const responseSchema = z.object({
  summary: z.string(),

  metrics: z.object({
    correctness: z.number().int().min(0).max(30),
    security: z.number().int().min(0).max(25),
    readability: z.number().int().min(0).max(20),
    performance: z.number().int().min(0).max(15),
    maintainability: z.number().int().min(0).max(10),
  }),

  issues: z.array(
    z.object({
      title: z.string(),
      severity: z.enum([
        "Critical",
        "High",
        "Medium",
        "Low",
      ]),
      category: z.enum([
        "Correctness",
        "Security",
        "Readability",
        "Performance",
        "Maintainability",
      ]),
      line: z.number().int().positive(),
      description: z.string(),
      explanation: z.string(),
      impact: z.string(),
      recommendation: z.string(),
      original: z.string(),
      improved: z.string(),
    })
  ),

  improvedCode: z.string(),
  improvements: z.array(z.string()),
});

export async function analyzeCode(input) {
  const prompt = buildAnalysisPrompt(input);

  const response = await ai.models.generateContent({
    model:
      process.env.GEMINI_MODEL ||
      "gemini-3.5-flash-lite",

    contents: prompt,

    config: {
      responseMimeType: "application/json",
      temperature: 0.2,
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty response");
  }

  const parsed = JSON.parse(response.text);
  const result = responseSchema.parse(parsed);

  const totalLines = input.code.split(/\r\n|\r|\n/).length;

  if (result.issues.some((issue) => issue.line > totalLines)) {
    throw new Error("AI returned invalid issue line numbers");
  }

  const score = Object.values(result.metrics).reduce(
    (total, value) => total + value,
    0
  );

  const issues = result.issues.map((issue, index) => ({
    ...issue,
    id: String(index + 1),
  }));

  return {
    ...result,
    score,
    issues,

    statistics: {
      totalIssues: issues.length,

      highSeverity: issues.filter(
        (issue) =>
          issue.severity === "High" ||
          issue.severity === "Critical"
      ).length,

      securityIssues: issues.filter(
        (issue) => issue.category === "Security"
      ).length,

      suggestedFixes: issues.filter(
        (issue) => issue.improved.trim().length > 0
      ).length,
    },

    originalCode: input.code,
    language: input.language,
    fileName: input.fileName || "source",
    analyzedAt: new Date().toISOString(),
  };
}
