import Anthropic from "@anthropic-ai/sdk";
import type { IntakeRequest, TrainingPlan, StepDetailRequest, StepDetailResponse } from "../../../shared/types.js";
import { buildIntakePrompt } from "../prompts/intake.js";
import { buildStepPrompt } from "../prompts/step.js";
import { getWorkspaceData } from "./clickup-adapter.js";

const client = new Anthropic();

export async function generateTrainingPlan(request: IntakeRequest): Promise<TrainingPlan> {
  const workspace = await getWorkspaceData();
  const prompt = buildIntakePrompt(request, workspace);

  const message = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "";
  const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) || text.match(/(\{[\s\S]*\})/);

  if (!jsonMatch) {
    throw new Error("Failed to parse training plan from AI response");
  }

  return JSON.parse(jsonMatch[1]) as TrainingPlan;
}

export async function generateStepDetail(request: StepDetailRequest): Promise<StepDetailResponse> {
  const workspace = await getWorkspaceData();
  const prompt = buildStepPrompt(request, workspace);

  const message = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 2048,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "";

  return {
    stepId: request.stepId,
    detail: text,
  };
}
