import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fetchStepDetail } from "@/services/api";
import type {
  TrainingStep as TrainingStepType,
  TrainingPlan,
  AdminConfig,
} from "../../../../shared/types";
import { Check, ChevronDown, ChevronUp, Clock, Loader2 } from "lucide-react";

interface TrainingStepProps {
  step: TrainingStepType;
  plan: TrainingPlan;
  config: AdminConfig;
  onComplete: (stepId: string) => void;
}

export function TrainingStep({
  step,
  plan,
  config,
  onComplete,
}: TrainingStepProps) {
  const [expanded, setExpanded] = useState(false);
  const [detail, setDetail] = useState(step.detail ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleExpand() {
    if (expanded) {
      setExpanded(false);
      return;
    }

    setExpanded(true);

    if (!detail) {
      setLoading(true);
      setError("");
      try {
        const res = await fetchStepDetail({
          stepId: step.id,
          plan,
          config,
        });
        setDetail(res.detail);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load step details."
        );
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <Card
      className={`transition-colors ${step.completed ? "opacity-60" : ""}`}
    >
      <CardHeader
        className="cursor-pointer"
        onClick={handleExpand}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              {step.completed && (
                <Check className="size-4 shrink-0 text-green-600" />
              )}
              <CardTitle className="text-base">{step.title}</CardTitle>
            </div>
            <CardDescription className="mt-1">
              {step.summary}
            </CardDescription>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Badge variant="secondary">{step.category}</Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3" />
              {step.estimatedMinutes}m
            </span>
            {expanded ? (
              <ChevronUp className="size-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="size-4 text-muted-foreground" />
            )}
          </div>
        </div>
      </CardHeader>

      {expanded && (
        <CardContent>
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Loading details...
            </div>
          )}

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          {detail && !loading && (
            <div className="prose prose-sm max-w-none dark:prose-invert">
              {detail.split("\n").map((line, i) => (
                <p key={i}>{line || "\u00A0"}</p>
              ))}
            </div>
          )}

          {!step.completed && !loading && (
            <div className="mt-4">
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  onComplete(step.id);
                }}
              >
                <Check className="size-4" />
                Mark as done
              </Button>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
