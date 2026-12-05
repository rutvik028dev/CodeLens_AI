
import { analysisSchema } from "../validators/analysisValidator.js";
import { analyzeCode } from "../services/analysisService.js";

export async function analyzeCodeController(req, res) {
  const validation = analysisSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid analysis request",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  try {
    const result = await analyzeCode(validation.data);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Analysis failed:", error.name, error.status);

    if (Number(error.status || error.code) === 429) {
      return res.status(429).json({
        success: false,
        message: "AI quota exceeded. Please try again later.",
      });
    }

    return res.status(502).json({
      success: false,
      message: "AI analysis failed. Please try again.",
    });
  }
}
