import { Router } from "express";
import { getWorkspaceData } from "../services/clickup-adapter.js";

export const clickupRouter = Router();

clickupRouter.get("/workspace", async (_req, res) => {
  try {
    const data = await getWorkspaceData();
    res.json(data);
  } catch (err) {
    console.error("[clickup/workspace]", err);
    res.status(500).json({ error: "Failed to fetch workspace data" });
  }
});
