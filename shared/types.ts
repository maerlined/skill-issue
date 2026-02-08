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
