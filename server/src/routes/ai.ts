import { Router } from "express";
import type {
  IntakeRequest,
  IntakeResponse,
  StepDetailRequest,
  StepDetailResponse,
  LearningStyle,
  AdaptiveIntakeRequest,
  AdaptiveIntakeResponse,
  QuestionAnswer,
} from "../../../shared/types.js";
import { generateTrainingPlan, generateStepDetail, generateNextQuestionOrPlan } from "../services/claude.js";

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

// Validate AdaptiveIntakeRequest input
function validateAdaptiveIntakeRequest(body: unknown): body is AdaptiveIntakeRequest {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;

  if (!b.conversationState || typeof b.conversationState !== "object") return false;
  const state = b.conversationState as Record<string, unknown>;

  if (!Array.isArray(state.answers)) return false;

  if (!b.config || typeof b.config !== "object") return false;

  return true;
}

aiRouter.post("/adaptive-intake", async (req, res) => {
  try {
    if (!validateAdaptiveIntakeRequest(req.body)) {
      return res.status(400).json({
        error: "Invalid adaptive intake request",
        details: "Missing or invalid required fields: conversationState.answers (array), config (object)",
      });
    }

    const body = req.body as AdaptiveIntakeRequest;
    const response = await generateNextQuestionOrPlan(body);
    res.json(response);
  } catch (err) {
    console.error("[ai/adaptive-intake]", err);
    res.status(500).json({ error: "Failed to generate adaptive intake response" });
  }
});

// Test endpoint: Bastian persona — runs the full adaptive intake flow automatically
aiRouter.get("/test-adaptive-intake", async (_req, res) => {
  try {
    const config = {
      orgContext: "INGY — a <20-person startup selling B2B services",
      clickupApiKey: "",
      useMock: true,
      strictness: 50,
    };

    // Bastian's canned answers, keyed by question number
    const bastianAnswers: Record<number, { answer: string | string[] | number; matchHint: string }> = {
      1: { answer: "ceo", matchHint: "role" },
      2: { answer: ["revenue-visibility", "account-health"], matchHint: "priorities" },
      3: { answer: "spreadsheets", matchHint: "tracking" },
      4: { answer: "Quoted deals look the same as paid deals — I can't tell what's real revenue vs hopeful pipeline", matchHint: "frustration" },
      5: { answer: 5, matchHint: "accounts" },
      6: { answer: "step-by-step", matchHint: "learning" },
      7: { answer: 15, matchHint: "time" },
    };

    const conversationLog: { questionNumber: number; question: string; answer: string | string[] | number }[] = [];
    const answers: QuestionAnswer[] = [];
    let finalPlan: AdaptiveIntakeResponse | null = null;

    for (let round = 0; round < 10; round++) {
      const request: AdaptiveIntakeRequest = {
        conversationState: { answers },
        config,
      };

      console.log(`\n[test-adaptive-intake] Round ${round + 1}, sending ${answers.length} answers`);
      const response = await generateNextQuestionOrPlan(request);

      if (response.type === "plan") {
        console.log("[test-adaptive-intake] Plan received!");
        finalPlan = response;
        break;
      }

      if (!response.question) {
        console.error("[test-adaptive-intake] No question in response");
        break;
      }

      const q = response.question;
      const questionNum = answers.length + 1;
      const cannedAnswer = bastianAnswers[questionNum];

      // Use canned answer if available, otherwise use first option or default text
      let answerValue: string | string[] | number;
      if (cannedAnswer) {
        answerValue = cannedAnswer.answer;
      } else if (q.options && q.options.length > 0) {
        answerValue = q.options[0].value;
      } else {
        answerValue = "I'd like to understand the full picture";
      }

      console.log(`[test-adaptive-intake] Q${questionNum}: "${q.prompt}"`);
      console.log(`[test-adaptive-intake] A${questionNum}: ${JSON.stringify(answerValue)}`);

      conversationLog.push({
        questionNumber: questionNum,
        question: q.prompt,
        answer: answerValue,
      });

      answers.push({
        questionId: q.id,
        question: q.prompt,
        answer: answerValue,
      });
    }

    res.json({
      conversationLog,
      plan: finalPlan?.plan || null,
      totalQuestions: conversationLog.length,
      _testNote: "Bastian (CEO) adaptive intake — full automated conversation",
    });
  } catch (err) {
    console.error("[ai/test-adaptive-intake]", err);
    res.status(500).json({ error: "Test adaptive intake failed", details: String(err) });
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
