import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import type { TrainingPlan, AdminConfig } from "../../../../shared/types";
import { TrainingStep } from "./TrainingStep";

const DEFAULT_CONFIG: AdminConfig = {
  orgContext: "",
  clickupApiKey: "",
  useMock: true,
  strictness: 50,
};

function loadPlan(): TrainingPlan | null {
  try {
    const raw = localStorage.getItem("skill-issue-plan");
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through
  }
  return null;
}

function loadConfig(): AdminConfig {
  try {
    const raw = localStorage.getItem("skill-issue-config");
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through
  }
  return DEFAULT_CONFIG;
}

export function TrainingFlow() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState<TrainingPlan | null>(loadPlan);
  const config = loadConfig();

  useEffect(() => {
    if (!plan) {
      navigate("/");
    }
  }, [plan, navigate]);

  if (!plan) return null;

  const completedCount = plan.steps.filter((s) => s.completed).length;
  const totalCount = plan.steps.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  function handleComplete(stepId: string) {
    setPlan((prev) => {
      if (!prev) return prev;
      const updated = {
        ...prev,
        steps: prev.steps.map((s) =>
          s.id === stepId ? { ...s, completed: true } : s
        ),
      };
      localStorage.setItem("skill-issue-plan", JSON.stringify(updated));
      return updated;
    });
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Your learning path
        </h1>
        <p className="mt-2 text-muted-foreground">
          Personalized for a {plan.role} who prefers to{" "}
          {plan.learningStyle === "show-me"
            ? "be shown how"
            : plan.learningStyle === "let-me-read"
              ? "read and study"
              : "learn by doing"}
          .
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Progress</span>
          <span className="text-muted-foreground">
            {completedCount} of {totalCount} steps done
          </span>
        </div>
        <Progress value={progressPercent} className="mt-2" />
      </div>

      <div className="flex flex-col gap-4">
        {plan.steps.map((step) => (
          <TrainingStep
            key={step.id}
            step={step}
            plan={plan}
            config={config}
            onComplete={handleComplete}
          />
        ))}
      </div>

      {completedCount === totalCount && totalCount > 0 && (
        <div className="mt-8 text-center">
          <p className="mb-4 text-lg font-semibold">
            You've completed your learning path!
          </p>
          <Button
            variant="outline"
            onClick={() => {
              localStorage.removeItem("skill-issue-plan");
              navigate("/");
            }}
          >
            Start over
          </Button>
        </div>
      )}
    </div>
  );
}
