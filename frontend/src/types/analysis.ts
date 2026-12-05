
export interface AnalysisRequest {
  code: string;
  language: string;
  fileName: string;
}

export interface AnalysisIssue {
  id: string;
  title: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  category: string;
  line: number;
  description: string;
  explanation: string;
  impact: string;
  recommendation: string;
  original: string;
  improved: string;
}

export interface AnalysisResult {
  summary: string;
  score: number;

  metrics: {
    correctness: number;
    security: number;
    readability: number;
    performance: number;
    maintainability: number;
  };

  issues: AnalysisIssue[];

  statistics: {
    totalIssues: number;
    highSeverity: number;
    securityIssues: number;
    suggestedFixes: number;
  };

  originalCode: string;
  improvedCode: string;
  improvements: string[];
  language: string;
  fileName: string;
  analyzedAt: string;
}

export interface AnalysisResponse {
  success: boolean;
  data: AnalysisResult;
}
