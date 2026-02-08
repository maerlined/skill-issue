import { Router } from "express";
import type { IntakeRequest, IntakeResponse, StepDetailRequest, StepDetailResponse } from "../../../shared/types.js";
import { generateTrainingPlan, generateStepDetail } from "../services/claude.js";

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

// Test endpoint: generates a training plan for a CEO learning ClickUp
aiRouter.get("/test-intake", async (_req, res) => {
  try {
    const testRequest: IntakeRequest = {
      answers: {
        role: "CEO",
        dailyWork: [
          "reviewing team progress",
          "strategic planning",
          "stakeholder updates",
        ],
        learningStyle: "show-me",
        goals:
          "Get a birds-eye view of what my team is working on without getting into the weeds",
      },
      config: {
        orgContext: "A 12-person tech startup building a SaaS product",
        clickupApiKey: "",
        useMock: true,
        strictness: 40,
      },
    };

    const plan = await generateTrainingPlan(testRequest);
    res.json({ plan, _testNote: "Generated from hardcoded CEO intake answers" });
  } catch (err) {
    console.error("[ai/test-intake]", err);
    res.status(500).json({ error: "Test intake failed", details: String(err) });
  }
});

// Test endpoint: expands a hardcoded step for a CEO
aiRouter.get("/test-step", async (_req, res) => {
  try {
    const testRequest: StepDetailRequest = {
      stepId: "step-1",
      plan: {
        userId: "user-1",
        role: "CEO",
        learningStyle: "show-me",
        steps: [
          {
            id: "step-1",
            title: "Build your executive dashboard",
            summary:
              "Create a high-level dashboard that shows team workload, project status, and upcoming milestones across all spaces.",
            estimatedMinutes: 10,
            category: "dashboards",
            completed: false,
          },
        ],
        generatedAt: new Date().toISOString(),
      },
      config: {
        orgContext: "A 12-person tech startup building a SaaS product",
        clickupApiKey: "",
        useMock: true,
        strictness: 40,
      },
    };

    const result = await generateStepDetail(testRequest);
    res.json({ ...result, _testNote: "Generated from hardcoded CEO step" });
  } catch (err) {
    console.error("[ai/test-step]", err);
    res.status(500).json({ error: "Test step failed", details: String(err) });
  }
});
