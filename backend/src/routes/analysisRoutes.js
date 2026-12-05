import express from "express";
import rateLimit from "express-rate-limit";
import {
  analyzeCodeController,
} from "../controllers/analysisController.js";

const router = express.Router();

const analysisLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

router.post(
  "/",
  analysisLimiter,
  analyzeCodeController
);

export default router;