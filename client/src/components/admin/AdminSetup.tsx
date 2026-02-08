import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import type { AdminConfig } from "../../../../shared/types";

const STORAGE_KEY = "skill-issue-config";

const DEFAULT_CONFIG: AdminConfig = {
  orgContext: "",
  clickupApiKey: "",
  useMock: true,
  strictness: 50,
};

function loadConfig(): AdminConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through
  }
  return DEFAULT_CONFIG;
}

export function AdminSetup() {
  const [config, setConfig] = useState<AdminConfig>(loadConfig);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (saved) {
      const t = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(t);
    }
  }, [saved]);

  function update<K extends keyof AdminConfig>(key: K, value: AdminConfig[K]) {
    setConfig((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Admin Setup</h1>
        <p className="mt-2 text-muted-foreground">
          Configure the workspace connection and training behavior.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Organization context</CardTitle>
            <CardDescription>
              Describe your org so the training content can reference real
              examples (team names, project types, workflows, etc.).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={config.orgContext}
              onChange={(e) => update("orgContext", e.target.value)}
              placeholder="e.g. We're a 12-person startup building a B2B SaaS product. We use sprints, have 3 engineering squads..."
              className="min-h-28"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ClickUp API key</CardTitle>
            <CardDescription>
              Used to pull your real workspace data (spaces, lists, members).
              Leave blank to use mock data.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              type="password"
              value={config.clickupApiKey}
              onChange={(e) => update("clickupApiKey", e.target.value)}
              placeholder="pk_..."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data source</CardTitle>
            <CardDescription>
              Use mock data for testing without a real ClickUp workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={config.useMock}
                onChange={(e) => update("useMock", e.target.checked)}
                className="size-4 rounded border-border accent-primary"
              />
              <span className="text-sm font-medium">Use mock data</span>
            </label>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Training strictness</CardTitle>
            <CardDescription>
              How closely should the training follow a prescribed path?
              Lower values let learners explore freely; higher values keep
              them on a structured track.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Slider
                value={[config.strictness]}
                onValueChange={([v]) => update("strictness", v)}
                min={0}
                max={100}
                step={1}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <Label>Exploratory</Label>
                <span className="font-medium text-foreground">
                  {config.strictness}
                </span>
                <Label>Prescribed</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button size="lg" onClick={handleSave}>
          {saved ? "Saved!" : "Save configuration"}
        </Button>
      </div>
    </div>
  );
}
