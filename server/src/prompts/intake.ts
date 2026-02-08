import type { IntakeRequest, WorkspaceData } from "../../../shared/types.js";

export function buildIntakePrompt(request: IntakeRequest, workspace: WorkspaceData): string {
  const { answers, config } = request;

  return `You are an expert software trainer creating a personalized onboarding plan for ClickUp.

## Context
- Organization: ${config.orgContext || "A tech startup"}
- Workspace: "${workspace.workspace.name}"
- Spaces: ${workspace.spaces.map((s) => `${s.name} (${s.lists.join(", ")})`).join("; ")}
- Team members: ${workspace.members.map((m) => `${m.name} (${m.role})`).join(", ")}
- Training strictness: ${config.strictness}/100 (0 = exploratory, 100 = prescribed)

## User Profile
- Role: ${answers.role}
- Daily work: ${answers.dailyWork.join(", ")}
- Learning style: ${answers.learningStyle}
- Goals: ${answers.goals}

## Learning Style Guide
- "show-me": Provide visual descriptions, step-by-step walkthroughs with "click here, then here" instructions
- "let-me-read": Provide concise written explanations with key concepts and tips
- "let-me-try": Provide hands-on tasks with clear objectives and minimal hand-holding

## Instructions
Generate a personalized training plan as JSON. The plan should:
1. Start with an overview of ClickUp relevant to their role
2. Progress from basic navigation to role-specific power features
3. Focus on features that directly help with their daily work and goals
4. Adapt the tone and detail level to their learning style
5. Include 5-8 training steps

Respond with ONLY a JSON object (no markdown fencing) matching this structure:
{
  "userId": "user-1",
  "role": "${answers.role}",
  "learningStyle": "${answers.learningStyle}",
  "steps": [
    {
      "id": "step-1",
      "title": "Step title",
      "summary": "Brief description of what this step covers and why it matters for the user",
      "estimatedMinutes": 5,
      "category": "navigation|views|tasks|dashboards|automation|integrations",
      "completed": false
    }
  ],
  "generatedAt": "${new Date().toISOString()}"
}`;
}
