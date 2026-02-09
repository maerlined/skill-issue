import type { AdaptiveIntakeResponse, IntakeQuestion, TrainingPlan } from "../../../shared/types.js";

/**
 * Scripted Bastian-persona adaptive intake flow.
 * Returns a deterministic question sequence based on answer count,
 * ending with the Ingy 7-step onboarding plan after question 7.
 *
 * Each question is designed for the Ingy CEO use-case and mirrors
 * what Claude would generate from the adaptive-intake prompt.
 */

const SCRIPTED_QUESTIONS: IntakeQuestion[] = [
  {
    id: "q-1",
    prompt: "What's your role at your company?",
    type: "select",
    options: [
      { value: "ceo", label: "CEO / Founder", description: "Company strategy and high-level oversight" },
      { value: "sales", label: "Sales", description: "Pipeline management and closing deals" },
      { value: "cs", label: "Customer Success", description: "Account health and retention" },
      { value: "ops", label: "Operations", description: "Process management and internal workflows" },
      { value: "engineering", label: "Engineering", description: "Product development and technical work" },
    ],
    helperText: "We'll tailor everything to how you actually use ClickUp",
  },
  {
    id: "q-2",
    prompt: "What matters most to you right now?",
    type: "multi-select",
    options: [
      { value: "revenue-visibility", label: "Revenue visibility", description: "See real forecast vs hopeful pipeline — know what's actually closing" },
      { value: "account-health", label: "Account health", description: "Which customers need attention, who's at risk, what's overdue" },
      { value: "team-workload", label: "Team workload", description: "Who's doing what, capacity, and bottlenecks" },
      { value: "process-efficiency", label: "Process efficiency", description: "Reduce manual work, automate handoffs between teams" },
    ],
    helperText: "Pick all that apply — we'll prioritise your training around these",
  },
  {
    id: "q-3",
    prompt: "How do you currently track your sales pipeline?",
    type: "select",
    options: [
      { value: "spreadsheets", label: "Spreadsheets", description: "Excel or Google Sheets with manual updates" },
      { value: "crm", label: "Dedicated CRM", description: "Salesforce, HubSpot, or similar" },
      { value: "clickup-basic", label: "Already in ClickUp", description: "Using lists or boards, but not fully set up" },
      { value: "head", label: "In my head", description: "No formal tracking system yet" },
    ],
    helperText: "This helps us show you the right starting point",
  },
  {
    id: "q-4",
    prompt: "What frustrates you most about your current setup?",
    type: "select",
    options: [
      { value: "no-certainty", label: "Can't separate real from hopeful", description: "Quoted deals look the same as paid — no certainty layer" },
      { value: "scattered-info", label: "Information is scattered", description: "Account details live in different places, no single view" },
      { value: "manual-updates", label: "Too much manual updating", description: "Spending time on data entry instead of actual work" },
      { value: "no-trust", label: "Don't trust the numbers", description: "Not sure if the system shows the complete picture" },
    ],
    helperText: "We'll address this directly in your training",
  },
  {
    id: "q-5",
    prompt: "How many active customer accounts does your team manage?",
    type: "slider",
    min: 1,
    max: 50,
    helperText: "Approximate is fine — this determines how we organise your views",
  },
  {
    id: "q-6",
    prompt: "How do you prefer to learn new tools?",
    type: "select",
    options: [
      { value: "step-by-step", label: "Show me step-by-step", description: "Walk me through each screen with clear instructions" },
      { value: "read-first", label: "Let me read first", description: "Give me the concepts, then I'll explore on my own" },
      { value: "hands-on", label: "Let me try things", description: "Point me in the right direction and let me figure it out" },
    ],
    helperText: "Every step will be formatted to match your style",
  },
  {
    id: "q-7",
    prompt: "How much time do you have right now?",
    type: "slider",
    min: 5,
    max: 30,
    helperText: "We'll fit your training into this window — you can always continue later",
  },
];

function learningStyleFromAnswers(
  answers: { questionId: string; answer: string | string[] | number }[]
): "show-me" | "let-me-read" | "let-me-try" {
  const q6 = answers.find((a) => a.questionId === "q-6");
  if (!q6) return "show-me";
  if (q6.answer === "read-first") return "let-me-read";
  if (q6.answer === "hands-on") return "let-me-try";
  return "show-me";
}

function roleFromAnswers(
  answers: { questionId: string; answer: string | string[] | number }[]
): string {
  const q1 = answers.find((a) => a.questionId === "q-1");
  if (!q1) return "User";
  const labels: Record<string, string> = {
    ceo: "CEO",
    sales: "Sales Lead",
    cs: "Customer Success",
    ops: "Operations",
    engineering: "Engineer",
  };
  return labels[q1.answer as string] || "User";
}

function buildMockPlan(
  answers: { questionId: string; answer: string | string[] | number }[]
): TrainingPlan {
  const role = roleFromAnswers(answers);
  const learningStyle = learningStyleFromAnswers(answers);

  return {
    userId: "user-1",
    role,
    learningStyle,
    steps: [
      {
        id: "step-1",
        title: "The money view — your Revenue Forecast dashboard",
        summary: "Open the Revenue Operations space and see weighted forecast by month. Change the date range to see the next 3 months of pipeline across Acme Corp, TechStart Inc, and your other accounts.",
        estimatedMinutes: 3,
        category: "dashboards",
        completed: false,
      },
      {
        id: "step-2",
        title: "Certainty — separate hope from reality",
        summary: "Filter your pipeline by Finance Status to see only Paid deals (real money) vs Quoted (hopeful). Your current pipeline shows €190k paid vs €265k still quoted — learn to read this at a glance.",
        estimatedMinutes: 2,
        category: "views",
        completed: false,
      },
      {
        id: "step-3",
        title: "Drill down — click a bar, see the deals",
        summary: "Click any month in the forecast chart to see which specific deals make up that number. Verify that the March bar includes the TechStart and Global Solutions deals you expect.",
        estimatedMinutes: 2,
        category: "navigation",
        completed: false,
      },
      {
        id: "step-4",
        title: "Major accounts — one filter, not a separate tab",
        summary: "Use the Major Account filter to instantly see only Acme Corp, TechStart Inc, and Enterprise Co. Custom fields + filters beat maintaining separate views for key accounts.",
        estimatedMinutes: 2,
        category: "views",
        completed: false,
      },
      {
        id: "step-5",
        title: "Account 360 — one company, full picture",
        summary: "Open Acme Corp and see linked deals (€120k paid, €85k in negotiation) plus open items (revised proposal, QBR scheduling) in a single view. This is your account narrative.",
        estimatedMinutes: 2,
        category: "views",
        completed: false,
      },
      {
        id: "step-6",
        title: "Add a deal — watch the forecast move",
        summary: "Create a new deal: €80k, 50% probability, May close, Quoted stage. Then check the May forecast — your weighted pipeline just increased by €40k. Edits have consequences.",
        estimatedMinutes: 3,
        category: "tasks",
        completed: false,
      },
      {
        id: "step-7",
        title: "Fix the 'missing tasks' moment",
        summary: "Enterprise Co shows 0 deals but has open items — that's the data gap. Learn to diagnose 'empty' views: check filters, verify relationships, confirm permissions. Trust returns when you know how to troubleshoot.",
        estimatedMinutes: 2,
        category: "navigation",
        completed: false,
      },
    ],
    generatedAt: new Date().toISOString(),
  };
}

export function getMockAdaptiveResponse(
  answerCount: number,
  answers: { questionId: string; question: string; answer: string | string[] | number }[]
): AdaptiveIntakeResponse {
  // After all 7 questions (or if somehow we exceed), return the plan
  if (answerCount >= 7) {
    return {
      type: "plan",
      plan: buildMockPlan(answers),
    };
  }

  // Return the next scripted question
  const question = SCRIPTED_QUESTIONS[answerCount];
  return {
    type: "question",
    question,
  };
}
