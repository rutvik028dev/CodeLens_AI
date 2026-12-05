import { z } from "zod";

export const analysisSchema = z.object({
  code: z.string()
    .min(1, "Source code is required")
    .max(100000, "Source code is too large")
    .refine((code) => code.trim().length > 0, {
      message: "Source code cannot be empty",
    })
    .refine((code) => Buffer.byteLength(code, "utf8") <= 100000, {
      message: "Source code must not exceed 100 KB",
    }),

  language: z.enum([
    "python",
    "javascript",
    "typescript",
    "java",
    "cpp",
  ]),

  fileName: z.string().max(255).optional(),
});