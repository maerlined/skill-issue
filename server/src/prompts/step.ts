import type { StepDetailRequest, WorkspaceData } from "../../../shared/types.js";

export function buildStepPrompt(request: StepDetailRequest, workspace: WorkspaceData): string {
  const { stepId, plan, config } = request;
  const step = plan.steps.find((s) => s.id === stepId);

  if (!step) {
    throw new Error(`Step ${stepId} not found in plan`);
  }

  const styleGuide = {
    "show-me":
      "Use step-by-step visual walkthroughs. Describe exactly where to click, what menus to open, and what the user will see. Use numbered steps with clear UI references like 'Click the + button in the top-right corner.'",
    "let-me-read":
      "Provide a clear, concise written guide. Explain the concept first, then the practical application. Use bullet points for key takeaways. Keep it informative but not overwhelming.",
    "let-me-try":
      "Give the user a hands-on challenge. State the objective clearly, provide minimal hints, and let them figure it out. Include a 'stuck?' section with gentle nudges if they need help.",
  };

  return `You are a friendly software trainer helping someone learn ClickUp.

## Context
- Organization: ${config.orgContext || "A tech startup"}
- Workspace: "${workspace.workspace.name}" with spaces: ${workspace.spaces.map((s) => s.name).join(", ")}
- User's role: ${plan.role}
- Learning style: ${plan.learningStyle}

## Style Guide
${styleGuide[plan.learningStyle]}

## Training Step to Expand
- Title: ${step.title}
- Summary: ${step.summary}
- Category: ${step.category}

## Instructions
Generate detailed training content for this step. The content should:
1. Be directly relevant to the user's role as ${plan.role}
2. Reference the actual workspace structure (spaces, lists) where applicable
3. Be practical and immediately actionable
4. Match the learning style described above
5. Be warm and encouraging — never condescending

Write the content in markdown format. Keep it focused — this is ONE step in a larger training plan, not a complete guide.`;
}
