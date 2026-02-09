import Anthropic from "@anthropic-ai/sdk";
import type {
  IntakeRequest,
  TrainingPlan,
  StepDetailRequest,
  StepDetailResponse,
  AdaptiveIntakeRequest,
  AdaptiveIntakeResponse,
  IngyWorkspaceData,
} from "../../../shared/types.js";
import { buildIntakePrompt } from "../prompts/intake.js";
import { buildStepPrompt } from "../prompts/step.js";
import { buildAdaptiveIntakePrompt } from "../prompts/adaptive-intake.js";
import { getWorkspaceData } from "./clickup-adapter.js";
import { getMockAdaptiveResponse } from "../mock/adaptive-intake-script.js";

const REQUEST_TIMEOUT_MS = 60_000;

function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not set. Add it to your .env file or environment variables."
    );
  }
  return new Anthropic({ apiKey });
}

async function callClaude(
  prompt: string,
  maxTokens: number,
  label: string
): Promise<string> {
  const client = getClient();
  const promptLen = prompt.length;
  console.log(`[claude/${label}] sending request (prompt: ${promptLen} chars)`);
  const start = Date.now();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const message = await client.messages.create(
      {
        model: "claude-sonnet-4-5-20250929",
        max_tokens: maxTokens,
        messages: [{ role: "user", content: prompt }],
      },
      { signal: controller.signal }
    );

    const elapsed = Date.now() - start;
    console.log(`[claude/${label}] response received (${elapsed}ms)`);

    return message.content[0].type === "text" ? message.content[0].text : "";
  } catch (err: unknown) {
    const elapsed = Date.now() - start;
    if (err instanceof Error && err.name === "AbortError") {
      console.error(`[claude/${label}] request timed out after ${elapsed}ms`);
      throw new Error(`Claude request timed out after ${REQUEST_TIMEOUT_MS}ms`);
    }
    console.error(`[claude/${label}] request failed after ${elapsed}ms:`, err);
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export async function generateTrainingPlan(request: IntakeRequest): Promise<TrainingPlan> {
  const workspace = await getWorkspaceData();
  const prompt = buildIntakePrompt(request, workspace);

  const text = await callClaude(prompt, 4096, "intake");

  const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) || text.match(/(\{[\s\S]*\})/);

  if (!jsonMatch) {
    throw new Error("Failed to parse training plan from AI response");
  }

  const parsed = JSON.parse(jsonMatch[1]) as Partial<TrainingPlan>;

  // Apply sensible defaults for partial responses
  const plan: TrainingPlan = {
    userId: parsed.userId || "user-1",
    role: parsed.role || request.answers.role,
    learningStyle: parsed.learningStyle || request.answers.learningStyle,
    steps: (parsed.steps || []).map((step: any, index: number) => ({
      id: step.id || `step-${index + 1}`,
      title: step.title || "Untitled step",
      summary: step.summary || "Learn this ClickUp feature",
      estimatedMinutes: step.estimatedMinutes || 10,
      category: step.category || "navigation",
      completed: step.completed ?? false,
    })),
    generatedAt: parsed.generatedAt || new Date().toISOString(),
  };

  if (plan.steps.length === 0) {
    throw new Error("Training plan has no steps");
  }

  return plan;
}

export async function generateStepDetail(request: StepDetailRequest): Promise<StepDetailResponse> {
  const workspace = await getWorkspaceData();
  const prompt = buildStepPrompt(request, workspace);

  const text = await callClaude(prompt, 2048, "step");

  return {
    stepId: request.stepId,
    detail: text,
  };
}

const FALLBACK_QUESTION: AdaptiveIntakeResponse = {
  type: "question",
  question: {
    id: "q-fallback",
    prompt: "What brings you to ClickUp today?",
    type: "select",
    options: [
      { value: "revenue", label: "Revenue tracking", description: "Pipeline, forecasts, and deal management" },
      { value: "operations", label: "Team operations", description: "Task management and workflows" },
      { value: "accounts", label: "Account management", description: "Customer health and relationships" },
      { value: "exploring", label: "Just exploring", description: "Getting a feel for the platform" },
    ],
    helperText: "We'll tailor your experience based on this",
  },
};

export async function generateNextQuestionOrPlan(
  request: AdaptiveIntakeRequest
): Promise<AdaptiveIntakeResponse> {
  // Mock mode: return scripted questions without calling any LLM
  const hasApiKey = !!process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== "your-api-key-here";
  if (request.config.useMock || !hasApiKey) {
    const { answers } = request.conversationState;
    console.log(`[adaptive-intake/mock] returning scripted response for answer count ${answers.length}`);
    return getMockAdaptiveResponse(answers.length, answers);
  }

  const workspace = await getWorkspaceData() as IngyWorkspaceData;
  const prompt = buildAdaptiveIntakePrompt(request, workspace);

  let text: string;
  try {
    text = await callClaude(prompt, 2048, "adaptive-intake");
  } catch (err) {
    console.error("[adaptive-intake] Claude call failed, returning fallback question:", err);
    return FALLBACK_QUESTION;
  }

  // Parse JSON — try fenced block first, then raw object
  const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) || text.match(/(\{[\s\S]*\})/);

  if (!jsonMatch) {
    console.warn("[adaptive-intake] Failed to extract JSON from response, returning fallback");
    return FALLBACK_QUESTION;
  }

  try {
    const parsed = JSON.parse(jsonMatch[1]) as AdaptiveIntakeResponse;

    if (parsed.type === "plan" && parsed.plan) {
      // Normalise plan fields
      parsed.plan = {
        userId: parsed.plan.userId || "user-1",
        role: parsed.plan.role || "User",
        learningStyle: parsed.plan.learningStyle || "show-me",
        steps: (parsed.plan.steps || []).map((step: any, index: number) => ({
          id: step.id || `step-${index + 1}`,
          title: step.title || "Untitled step",
          summary: step.summary || "Learn this ClickUp feature",
          estimatedMinutes: step.estimatedMinutes || 3,
          category: step.category || "navigation",
          completed: step.completed ?? false,
        })),
        generatedAt: parsed.plan.generatedAt || new Date().toISOString(),
      };

      if (parsed.plan.steps.length === 0) {
        console.warn("[adaptive-intake] Plan had 0 steps, returning fallback");
        return FALLBACK_QUESTION;
      }
    } else if (parsed.type === "question" && parsed.question) {
      // Ensure question has an id
      parsed.question.id = parsed.question.id || `q-${request.conversationState.answers.length + 1}`;
    } else {
      console.warn("[adaptive-intake] Response has invalid type field, returning fallback");
      return FALLBACK_QUESTION;
    }

    return parsed;
  } catch (err) {
    console.warn("[adaptive-intake] JSON parse failed, returning fallback:", err);
    return FALLBACK_QUESTION;
  }
}
