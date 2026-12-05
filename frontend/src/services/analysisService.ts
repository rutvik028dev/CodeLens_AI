
import api from "./api";

import type {
  AnalysisRequest,
  AnalysisResponse,
  AnalysisResult,
} from "../types/analysis";

export async function analyzeCode(
  input: AnalysisRequest
): Promise<AnalysisResult> {
  const response = await api.post<AnalysisResponse>(
    "/analyze",
    input,
    {
      timeout: 120000,
    }
  );

  if (!response.data.success || !response.data.data) {
    throw new Error("Code analysis failed.");
  }

  return response.data.data;
}
