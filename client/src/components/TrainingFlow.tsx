import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import type { TrainingPlan, TrainingStep, AdminConfig } from "../../../shared/types";
import { fetchStepDetail } from "../services/api";

export function TrainingFlow() {
  const location = useLocation();
  const navigate = useNavigate();
  const [plan, setPlan] = useState<TrainingPlan | null>(null);
  const [expandedStepId, setExpandedStepId] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [stepDetails, setStepDetails] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!location.state?.plan) {
      navigate("/");
      return;
    }
    setPlan(location.state.plan);
  }, [location, navigate]);

  if (!plan) return null;

  const completedCount = plan.steps.filter((s) => s.completed).length;
  const progressPercent = (completedCount / plan.steps.length) * 100;

  // Determine which steps are clickable:
  // - All completed steps
  // - The first incomplete step
  const getFirstIncompleteIndex = () => {
    return plan.steps.findIndex((s) => !s.completed);
  };

  const isStepClickable = (index: number, step: TrainingStep) => {
    if (step.completed) return true;
    return index === getFirstIncompleteIndex();
  };

  const handleStepClick = async (step: TrainingStep, index: number) => {
    if (!isStepClickable(index, step)) return;

    // If already expanded, collapse it
    if (expandedStepId === step.id) {
      setExpandedStepId(null);
      return;
    }

    // Expand the step
    setExpandedStepId(step.id);

    // Fetch detail if not already cached
    if (!stepDetails[step.id]) {
      setLoading(step.id);
      try {
        const config: AdminConfig = {
          orgContext: "",
          clickupApiKey: "",
          useMock: true,
          strictness: 50,
        };
        const response = await fetchStepDetail({
          stepId: step.id,
          plan,
          config,
        });
        setStepDetails((prev) => ({
          ...prev,
          [step.id]: response.detail,
        }));
      } catch (error) {
        console.error("Failed to fetch step detail:", error);
      } finally {
        setLoading(null);
      }
    }
  };

  const handleMarkComplete = (stepId: string) => {
    setPlan((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        steps: prev.steps.map((s) =>
          s.id === stepId ? { ...s, completed: true } : s
        ),
      };
    });
    setExpandedStepId(null);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      fundamentals: "bg-blue-100 text-blue-800",
      workflows: "bg-purple-100 text-purple-800",
      advanced: "bg-orange-100 text-orange-800",
      optimization: "bg-green-100 text-green-800",
      integration: "bg-pink-100 text-pink-800",
    };
    return colors[category.toLowerCase()] || "bg-slate-100 text-slate-800";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-4">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-slate-900">
            Your Training Plan
          </h1>
          <p className="text-slate-600">
            Learn ClickUp at your own pace • {plan.role}
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8 border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">
                Progress
              </span>
              <span className="text-sm font-semibold text-slate-900">
                {completedCount} of {plan.steps.length} completed
              </span>
            </div>
            <Progress value={progressPercent} className="h-3" />
            <p className="text-xs text-slate-600">
              Total time: ~{plan.steps.reduce((sum, s) => sum + s.estimatedMinutes, 0)} minutes
            </p>
          </div>
        </Card>

        {/* Training Steps */}
        <div className="space-y-3">
          {plan.steps.map((step, index) => {
            const isClickable = isStepClickable(index, step);
            const isExpanded = expandedStepId === step.id;
            const isLoading = loading === step.id;

            return (
              <div key={step.id}>
                <Card
                  className={`border-2 p-6 transition-all ${
                    isClickable
                      ? "cursor-pointer border-slate-200 bg-white hover:border-blue-300 hover:shadow-md"
                      : "border-slate-100 bg-slate-50"
                  } ${isExpanded ? "border-blue-500 shadow-md" : ""}`}
                  onClick={() => handleStepClick(step, index)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="mb-2 flex items-start gap-3">
                        <div className="mt-1 text-xl">
                          {step.completed ? "✅" : "⭕"}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600">
                            {step.summary}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <Badge
                          variant="secondary"
                          className={`${getCategoryColor(step.category)}`}
                        >
                          {step.category}
                        </Badge>
                        <span className="text-xs text-slate-500">
                          ~{step.estimatedMinutes} min
                        </span>
                      </div>
                    </div>
                    {isClickable && (
                      <div className="text-lg text-slate-400">
                        {isExpanded ? "▼" : "▶"}
                      </div>
                    )}
                  </div>
                </Card>

                {/* Expanded Detail */}
                {isExpanded && (
                  <Card className="border border-blue-200 bg-blue-50 p-6 shadow-sm">
                    {isLoading ? (
                      <div className="text-center text-sm text-slate-600">
                        Loading content...
                      </div>
                    ) : (
                      <div>
                        <div className="prose prose-sm max-w-none text-slate-900">
                          {stepDetails[step.id] ? (
                            <div className="whitespace-pre-wrap text-sm leading-relaxed">
                              {stepDetails[step.id]}
                            </div>
                          ) : (
                            <p className="text-slate-600">No detail available</p>
                          )}
                        </div>
                        {!step.completed && (
                          <Button
                            onClick={() => handleMarkComplete(step.id)}
                            className="mt-6 w-full bg-green-600 hover:bg-green-700"
                          >
                            Mark as Complete
                          </Button>
                        )}
                        {step.completed && (
                          <div className="mt-6 rounded-lg bg-green-100 p-3 text-center text-sm font-medium text-green-800">
                            ✓ Completed
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                )}
              </div>
            );
          })}
        </div>

        {/* Completion Message */}
        {completedCount === plan.steps.length && (
          <Card className="mt-8 border border-green-200 bg-green-50 p-8 text-center shadow-sm">
            <div className="mb-4 text-4xl">🎉</div>
            <h2 className="mb-2 text-2xl font-bold text-green-900">
              Training Complete!
            </h2>
            <p className="text-green-800">
              You're all set to start using ClickUp. Good luck!
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
