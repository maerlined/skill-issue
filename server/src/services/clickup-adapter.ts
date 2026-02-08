import type { WorkspaceData } from "../../../shared/types.js";
import mockWorkspace from "../mock/workspace.json" with { type: "json" };

export async function getWorkspaceData(): Promise<WorkspaceData> {
  const useMock = process.env.CLICKUP_USE_MOCK !== "false";

  if (useMock) {
    return mockWorkspace as WorkspaceData;
  }

  // Real ClickUp API integration (when API key is available)
  const apiKey = process.env.CLICKUP_API_KEY;
  if (!apiKey) {
    console.warn("[clickup] No API key, falling back to mock data");
    return mockWorkspace as WorkspaceData;
  }

  // TODO: Implement real ClickUp API calls
  // For now, return mock data
  return mockWorkspace as WorkspaceData;
}
