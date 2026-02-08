import { Router } from "express";
import type { IntakeRequest, IntakeResponse, StepDetailRequest, StepDetailResponse } from "../../../shared/types.js";
import { generateTrainingPlan } from "../services/claude.js";
import { generateStepDetail } from "../services/claude.js";

export const aiRouter = Router();

aiRouter.post("/intake", async (req, res) => {
  try {
    const body = req.body as IntakeRequest;
    const plan = await generateTrainingPlan(body);
    const response: IntakeResponse = { plan };
    res.json(response);
  } catch (err) {
    console.error("[ai/intake]", err);
    res.status(500).json({ error: "Failed to generate training plan" });
  }
});

aiRouter.post("/step", async (req, res) => {
  try {
    const body = req.body as StepDetailRequest;
    const result = await generateStepDetail(body);
    const response: StepDetailResponse = result;
    res.json(response);
  } catch (err) {
    console.error("[ai/step]", err);
    res.status(500).json({ error: "Failed to generate step detail" });
  }
});
