import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { submitIntake } from "@/services/api";
import type {
  IntakeAnswers,
  LearningStyle,
  AdminConfig,
} from "../../../../shared/types";
import { WelcomeStep } from "./WelcomeStep";
import { RoleStep } from "./RoleStep";
import { DailyWorkStep } from "./DailyWorkStep";
import { LearningStyleStep } from "./LearningStyleStep";
import { GoalsStep } from "./GoalsStep";

const TOTAL_STEPS = 5;

const DEFAULT_CONFIG: AdminConfig = {
  orgContext: "",
  clickupApiKey: "",
  useMock: true,
  strictness: 50,
};

function getConfig(): AdminConfig {
  try {
    const raw = localStorage.getItem("skill-issue-config");
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through
  }
  return DEFAULT_CONFIG;
}

export function IntakeWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [role, setRole] = useState("");
  const [dailyWork, setDailyWork] = useState<string[]>([]);
  const [learningStyle, setLearningStyle] = useState<LearningStyle | "">("");
  const [goals, setGoals] = useState("");

  function next() {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit() {
    if (!learningStyle) return;

    setIsSubmitting(true);
    setError("");

    const answers: IntakeAnswers = {
      role,
      dailyWork,
      learningStyle,
      goals,
    };

    try {
      const { plan } = await submitIntake({
        answers,
        config: getConfig(),
      });
      localStorage.setItem("skill-issue-plan", JSON.stringify(plan));
      navigate("/learn");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
      setIsSubmitting(false);
    }
  }

  const progressPercent = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col px-4 py-12">
      {step > 0 && (
        <div className="mb-8">
          <Progress value={progressPercent} className="h-1.5" />
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Step {step + 1} of {TOTAL_STEPS}
          </p>
        </div>
      )}

      <div className="flex flex-1 items-center">
        <div className="w-full">
          {step === 0 && <WelcomeStep onNext={next} />}
          {step === 1 && (
            <RoleStep
              value={role}
              onChange={setRole}
              onNext={next}
              onBack={back}
            />
          )}
          {step === 2 && (
            <DailyWorkStep
              value={dailyWork}
              onChange={setDailyWork}
              onNext={next}
              onBack={back}
            />
          )}
          {step === 3 && (
            <LearningStyleStep
              value={learningStyle}
              onChange={setLearningStyle}
              onNext={next}
              onBack={back}
            />
          )}
          {step === 4 && (
            <GoalsStep
              value={goals}
              onChange={setGoals}
              onSubmit={handleSubmit}
              onBack={back}
              isSubmitting={isSubmitting}
            />
          )}

          {error && (
            <p className="mt-4 text-center text-sm text-destructive">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
