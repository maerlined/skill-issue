import type {
  IntakeRequest,
  IntakeResponse,
  StepDetailRequest,
  StepDetailResponse,
  WorkspaceData,
  AdaptiveIntakeRequest,
  AdaptiveIntakeResponse,
} from "../../../shared/types";

const BASE = "/api";

export async function fetchWorkspace(): Promise<WorkspaceData> {
  const res = await fetch(`${BASE}/workspace`);
  if (!res.ok) throw new Error("Failed to fetch workspace");
  return res.json();
}

export async function submitIntake(
  request: IntakeRequest
): Promise<IntakeResponse> {
  const res = await fetch(`${BASE}/intake`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  if (!res.ok) throw new Error("Failed to submit intake");
  return res.json();
}

export async function fetchStepDetail(
  request: StepDetailRequest
): Promise<StepDetailResponse> {
  const res = await fetch(`${BASE}/step`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  if (!res.ok) throw new Error("Failed to fetch step detail");
  return res.json();
}

export async function submitAdaptiveIntake(
  request: AdaptiveIntakeRequest
): Promise<AdaptiveIntakeResponse> {
  const res = await fetch(`${BASE}/adaptive-intake`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  if (!res.ok) throw new Error("Failed to submit adaptive intake");
  return res.json();
}
