// ── Workspace (ClickUp or mock) ──

export interface WorkspaceMember {
  name: string;
  role: string;
  accessLevel: "admin" | "member" | "guest";
}

export interface WorkspaceSpace {
  name: string;
  lists: string[];
}

export interface WorkspaceData {
  workspace: { name: string; id: string };
  members: WorkspaceMember[];
  spaces: WorkspaceSpace[];
}

// ── User intake ──

export type LearningStyle = "show-me" | "let-me-read" | "let-me-try";

export interface IntakeAnswers {
  role: string;
  dailyWork: string[];
  learningStyle: LearningStyle;
  goals: string;
}

// ── Training plan (AI-generated) ──

export interface TrainingStep {
  id: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  category: string;
  completed: boolean;
  detail?: string; // populated on-demand via /api/step
}

export interface TrainingPlan {
  userId: string;
  role: string;
  learningStyle: LearningStyle;
  steps: TrainingStep[];
  generatedAt: string;
}

// ── Admin config ──

export interface AdminConfig {
  orgContext: string;
  clickupApiKey: string;
  useMock: boolean;
  strictness: number; // 0 (exploratory) to 100 (prescribed)
}

// ── API request/response shapes ──

export interface IntakeRequest {
  answers: IntakeAnswers;
  config: AdminConfig;
}

export interface IntakeResponse {
  plan: TrainingPlan;
}

export interface StepDetailRequest {
  stepId: string;
  plan: TrainingPlan;
  config: AdminConfig;
}

export interface StepDetailResponse {
  stepId: string;
  detail: string;
}

// ── Adaptive intake ──

export type QuestionType = "select" | "multi-select" | "text" | "slider";

export interface QuestionOption {
  value: string;
  label: string;
  description?: string;
}

export interface IntakeQuestion {
  id: string;
  prompt: string;
  type: QuestionType;
  options?: QuestionOption[];
  placeholder?: string;
  min?: number;
  max?: number;
  helperText?: string;
}

export interface QuestionAnswer {
  questionId: string;
  question: string;
  answer: string | string[] | number;
}

export interface ConversationState {
  answers: QuestionAnswer[];
}

export interface AdaptiveIntakeRequest {
  conversationState: ConversationState;
  config: AdminConfig;
}

export interface AdaptiveIntakeResponse {
  type: "question" | "plan";
  question?: IntakeQuestion;
  plan?: TrainingPlan;
}

// ── Ingy domain model ──

export interface Organization {
  id: string;
  name: string;
  isMajor: boolean;
  maturity: "new" | "growing" | "mature" | "declining";
}

export interface Deal {
  id: string;
  orgId: string;
  stage: "quoted" | "negotiation" | "won" | "lost";
  financeStatus: "quoted" | "invoiced" | "paid";
  value: number;
  probability: number;
  closeMonth: string;
}

export interface OpenItem {
  id: string;
  orgId: string;
  dealId?: string;
  title: string;
  owner: string;
  dueDate: string;
  type: "sales" | "ops" | "support";
  status: "open" | "waiting" | "done";
}

export interface IngyWorkspaceData extends WorkspaceData {
  organizations: Organization[];
  deals: Deal[];
  openItems: OpenItem[];
}
