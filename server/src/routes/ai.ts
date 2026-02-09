import { Router } from "express";
import type { IntakeRequest, IntakeResponse, StepDetailRequest, StepDetailResponse, LearningStyle } from "../../../shared/types.js";
import { generateTrainingPlan, generateStepDetail } from "../services/claude.js";

export const aiRouter = Router();

// Validate IntakeRequest input
function validateIntakeRequest(body: unknown): body is IntakeRequest {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;

  if (!b.answers || typeof b.answers !== "object") return false;
  const answers = b.answers as Record<string, unknown>;

  if (!answers.role || typeof answers.role !== "string" || !answers.role.trim()) {
    return false;
  }

  if (!answers.learningStyle || typeof answers.learningStyle !== "string") {
    return false;
  }

  const validStyles: LearningStyle[] = ["show-me", "let-me-read", "let-me-try"];
  if (!validStyles.includes(answers.learningStyle as LearningStyle)) {
    return false;
  }

  return true;
}

// Validate StepDetailRequest input
function validateStepDetailRequest(body: unknown): body is StepDetailRequest {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;

  if (!b.stepId || typeof b.stepId !== "string" || !b.stepId.trim()) {
    return false;
  }

  if (!b.plan || typeof b.plan !== "object") {
    return false;
  }
  const plan = b.plan as Record<string, unknown>;

  if (!Array.isArray(plan.steps)) {
    return false;
  }

  return true;
}

aiRouter.post("/intake", async (req, res) => {
  try {
    if (!validateIntakeRequest(req.body)) {
      return res.status(400).json({
        error: "Invalid intake request",
        details: "Missing or invalid required fields: answers.role (string), answers.learningStyle (show-me|let-me-read|let-me-try)",
      });
    }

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
    if (!validateStepDetailRequest(req.body)) {
      return res.status(400).json({
        error: "Invalid step request",
        details: "Missing or invalid required fields: stepId (string), plan (TrainingPlan)",
      });
    }

    const body = req.body as StepDetailRequest;

    // Verify stepId exists in plan
    const stepExists = body.plan.steps.some((s: typeof body.plan.steps[0]) => s.id === body.stepId);
    if (!stepExists) {
      return res.status(400).json({
        error: "Step not found",
        details: `Step with id "${body.stepId}" not found in training plan`,
      });
    }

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
