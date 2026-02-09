import type { IntakeRequest, WorkspaceData, WorkspaceSpace, WorkspaceMember } from "../../../shared/types.js";

const roleHints: Record<string, string> = {
  CEO: `This user is a CEO/executive. Focus on:
    - High-level dashboards and portfolio views (not individual task creation)
    - Tracking team progress and workload at a glance
    - Status reporting and goals/OKRs
    - Understanding how work flows across the organization
    - Delegating effectively through ClickUp rather than micromanaging tasks
    Do NOT include steps about creating tasks, setting due dates, or subtask management.`,
  "Engineering Manager": `This user manages engineers. Focus on:
    - Sprint planning views and workload management
    - Tracking velocity, blockers, and team capacity
    - Code integration features (GitHub, GitLab)
    - Automations for engineering workflows`,
  Designer: `This user is a designer. Focus on:
    - Visual project boards and timeline views
    - Proofing and feedback workflows
    - Design handoff integrations (Figma)
    - Creative asset organization`,
};

function getRoleHint(role: string): string {
  // Check for exact match first, then partial matches
  const exact = roleHints[role];
  if (exact) return exact;

  const lower = role.toLowerCase();
  for (const [key, hint] of Object.entries(roleHints)) {
    if (lower.includes(key.toLowerCase())) return hint;
  }

  return `Tailor the plan specifically to someone in a "${role}" role. Focus on the features most relevant to their daily responsibilities.`;
}

export function buildIntakePrompt(request: IntakeRequest, workspace: WorkspaceData): string {
  const { answers, config } = request;

  return `You are an expert software trainer creating a personalized onboarding plan for ClickUp.

## Context
- Organization: ${config.orgContext || "A tech startup"}
- Workspace: "${workspace.workspace.name}"
- Spaces: ${workspace.spaces.map((s: WorkspaceSpace) => `${s.name} (${s.lists.join(", ")})`).join("; ")}
- Team members: ${workspace.members.map((m: WorkspaceMember) => `${m.name} (${m.role})`).join(", ")}
- Training strictness: ${config.strictness}/100 (0 = exploratory, 100 = prescribed)

## User Profile
- Role: ${answers.role}
- Daily work: ${answers.dailyWork.join(", ")}
- Learning style: ${answers.learningStyle}
- Goals: ${answers.goals}

## Role-Specific Guidance
${getRoleHint(answers.role)}

## Learning Style Guide
- "show-me": Provide visual descriptions, step-by-step walkthroughs with "click here, then here" instructions
- "let-me-read": Provide concise written explanations with key concepts and tips
- "let-me-try": Provide hands-on tasks with clear objectives and minimal hand-holding

## Instructions
Generate a personalized training plan as JSON. The plan should:
1. Start with an overview of ClickUp relevant to their specific role (not a generic tour)
2. Progress from orientation to role-specific power features
3. Every step must include a concrete action or outcome (e.g., "Build a dashboard showing team workload" not "Learn about dashboards")
4. Focus ONLY on features that directly help with their daily work and goals — skip irrelevant features
5. The summary for each step should explain WHY this matters for their role, not just WHAT it is
6. Adapt the tone and detail level to their learning style
7. Include 5-8 training steps

Respond with ONLY a JSON object (no markdown fencing) matching this structure:
{
  "userId": "user-1",
  "role": "${answers.role}",
  "learningStyle": "${answers.learningStyle}",
  "steps": [
    {
      "id": "step-1",
      "title": "Step title — action-oriented",
      "summary": "What the user will do and why it matters for their role",
      "estimatedMinutes": 5,
      "category": "navigation|views|tasks|dashboards|automation|integrations",
      "completed": false
    }
  ],
  "generatedAt": "${new Date().toISOString()}"
}`;
}
