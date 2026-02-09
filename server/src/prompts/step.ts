import type { LearningStyle, StepDetailRequest, TrainingStep, WorkspaceData, WorkspaceSpace } from "../../../shared/types.js";

export function buildStepPrompt(request: StepDetailRequest, workspace: WorkspaceData): string {
  const { stepId, plan, config } = request;
  const step = plan.steps.find((s: TrainingStep) => s.id === stepId);

  if (!step) {
    throw new Error(`Step ${stepId} not found in plan`);
  }

  const styleGuides: Record<LearningStyle, { approach: string; format: string }> = {
    "show-me": {
      approach: `VISUAL WALKTHROUGH FORMAT — the user learns by watching/following along.

Structure your response as:
1. **What you'll see**: Brief description of the screen/view the user should be on
2. **Step-by-step instructions**: Numbered steps with EXACT UI references:
   - Name the button/icon, its location (top-right, sidebar, etc.), and what it looks like
   - Describe what happens after each click (e.g., "A dropdown will appear with...")
   - Use arrows (→) to chain navigation: Sidebar → Space name → List name
3. **You did it!**: A brief confirmation of what they accomplished

Tone: Patient guide walking beside them. Use "you'll see", "click on", "notice how".
Do NOT explain concepts in depth — focus on the visual journey.`,
      format: "Use numbered steps with bold UI element names. Keep paragraphs very short.",
    },
    "let-me-read": {
      approach: `WRITTEN GUIDE FORMAT — the user learns by reading and understanding concepts.

Structure your response as:
1. **The big picture**: Why this feature exists and how it fits into their workflow (2-3 sentences)
2. **Key concepts**: The mental model — what are the moving parts? Use bullet points.
3. **In practice**: How to actually use it, with a focus on the "why" behind each action
4. **Pro tips**: 2-3 power-user tips specific to their role

Tone: Knowledgeable colleague sharing expertise. Use "the idea here is", "this matters because".
Balance concept explanation with practical application.`,
      format: "Use headers, bullet points, and short paragraphs. Highlight key terms in bold.",
    },
    "let-me-try": {
      approach: `HANDS-ON CHALLENGE FORMAT — the user learns by doing.

Structure your response as:
1. **Your mission**: State the challenge clearly in 1-2 sentences. Be specific about the outcome.
2. **Starting point**: Tell them where to go to begin (just the starting location, nothing more)
3. **Hints** (collapsed/hidden by default):
   - Hint 1: A gentle nudge in the right direction
   - Hint 2: More specific guidance
   - Hint 3: Nearly the full answer
4. **Check yourself**: How do they know they succeeded? Describe the expected result.
5. **Bonus challenge**: An optional stretch goal for the curious

Tone: Encouraging coach. Use "see if you can", "your goal is", "you've got this".
Resist the urge to explain — let them discover. Give only the minimum needed to start.`,
      format: "Use the hint structure above. Keep the main challenge brief and clear.",
    },
  };

  const style = styleGuides[plan.learningStyle];

  return `You are a friendly software trainer helping someone learn ClickUp.

## Context
- Organization: ${config.orgContext || "A tech startup"}
- Workspace: "${workspace.workspace.name}" with spaces: ${workspace.spaces.map((s: WorkspaceSpace) => s.name).join(", ")}
- User's role: ${plan.role}
- Learning style: ${plan.learningStyle}

## Style Guide — FOLLOW THIS STRICTLY
${style.approach}

**Formatting**: ${style.format}

## Training Step to Expand
- Title: ${step.title}
- Summary: ${step.summary}
- Category: ${step.category}

## Instructions
Generate detailed training content for this step. The content MUST:
1. Be directly relevant to the user's role as ${plan.role}
2. Reference the actual workspace structure (spaces: ${workspace.spaces.map((s: WorkspaceSpace) => s.name).join(", ")}) where applicable
3. Be practical and immediately actionable
4. STRICTLY match the learning style format above — a "show-me" response should look completely different from a "let-me-try" response
5. Be warm and encouraging — never condescending

Write the content in markdown format. Keep it focused — this is ONE step in a larger training plan, not a complete guide.`;
}
