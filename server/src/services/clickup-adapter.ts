import type { WorkspaceData, WorkspaceMember, WorkspaceSpace, IngyWorkspaceData } from "../../../shared/types.js";
import mockWorkspace from "../mock/workspace.json" with { type: "json" };

const CLICKUP_API_BASE = "https://api.clickup.com/api/v2";

export async function getWorkspaceData(): Promise<IngyWorkspaceData> {
  const useMock = process.env.CLICKUP_USE_MOCK !== "false";

  if (useMock) {
    return mockWorkspace as IngyWorkspaceData;
  }

  const apiKey = process.env.CLICKUP_API_KEY;
  if (!apiKey) {
    console.warn("[clickup] No API key, falling back to mock data");
    return mockWorkspace as IngyWorkspaceData;
  }

  return fetchWorkspaceData(apiKey) as Promise<IngyWorkspaceData>;
}

// TODO: Real ClickUp API integration
// Each function below maps to a ClickUp API v2 endpoint.
// See: https://clickup.com/api/

async function fetchWorkspaceData(apiKey: string): Promise<WorkspaceData> {
  // TODO: GET /team — returns authorized teams (workspaces)
  // Response includes team.id, team.name, and team.members[]
  // We pick the first team and use its id for subsequent calls.
  const teamId = await getTeamId(apiKey);

  const [members, spaces] = await Promise.all([
    fetchMembers(apiKey, teamId),
    fetchSpaces(apiKey, teamId),
  ]);

  return {
    workspace: { name: "TODO: team name from API", id: teamId },
    members,
    spaces,
  };
}

async function getTeamId(_apiKey: string): Promise<string> {
  // TODO: GET /team
  // Headers: { Authorization: apiKey }
  // Returns { teams: [{ id, name, members }] }
  // Use teams[0].id as the workspace/team identifier
  throw new Error("ClickUp API not yet implemented — set CLICKUP_USE_MOCK=true");
}

async function fetchMembers(_apiKey: string, _teamId: string): Promise<WorkspaceMember[]> {
  // TODO: Members come from GET /team response (team.members[])
  // Each member has: { user: { id, username, email }, role }
  // Map to our WorkspaceMember shape:
  //   { name: user.username, role: invite.role_name, accessLevel: mapRole(role) }
  // Role mapping: owner/admin -> "admin", member -> "member", guest -> "guest"
  return [];
}

async function fetchSpaces(_apiKey: string, _teamId: string): Promise<WorkspaceSpace[]> {
  // TODO: GET /team/{team_id}/space?archived=false
  // Headers: { Authorization: apiKey }
  // Returns { spaces: [{ id, name, ... }] }
  // For each space, fetch its lists:
  //   GET /space/{space_id}/list — returns { lists: [{ id, name }] }
  // Map to our WorkspaceSpace shape:
  //   { name: space.name, lists: lists.map(l => l.name) }
  return [];
}

// TODO: Future endpoints to add for richer workspace context:
//
// fetchFolders(apiKey, spaceId):
//   GET /space/{space_id}/folder — returns folders, each containing lists
//   Useful for deeply nested workspace structures
//
// fetchTasks(apiKey, listId):
//   GET /list/{list_id}/task — returns tasks in a list
//   Could be used to show real task examples during training
//
// fetchCustomFields(apiKey, listId):
//   GET /list/{list_id}/field — returns custom fields
//   Useful for teaching users about their org's specific ClickUp setup
