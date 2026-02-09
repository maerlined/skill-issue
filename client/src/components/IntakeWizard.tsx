import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import type { IntakeAnswers, LearningStyle } from "../../../shared/types";
import { submitIntake } from "../services/api";

const DAILY_WORK_OPTIONS = [
  "Managing sprints",
  "Tracking bugs",
  "Design handoffs",
  "Roadmap planning",
  "Hiring pipeline",
  "Client feedback",
  "Resource allocation",
  "Status reporting",
];

const LEARNING_STYLES: { label: string; value: LearningStyle }[] = [
  { label: "Show me", value: "show-me" },
  { label: "Let me read", value: "let-me-read" },
  { label: "Let me try", value: "let-me-try" },
];

export function IntakeWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<IntakeAnswers>({
    role: "",
    goals: "",
    dailyWork: [],
    learningStyle: "show-me",
  });

  const progress = ((currentStep + 1) / 5) * 100;

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAnswers({ ...answers, role: e.target.value });
  };

  const handleGoalsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setAnswers({ ...answers, goals: e.target.value });
  };

  const handleDailyWorkToggle = (task: string) => {
    setAnswers((prev) => ({
      ...prev,
      dailyWork: prev.dailyWork.includes(task)
        ? prev.dailyWork.filter((t) => t !== task)
        : [...prev.dailyWork, task],
    }));
  };

  const handleLearningStyleChange = (style: LearningStyle) => {
    setAnswers({ ...answers, learningStyle: style });
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await submitIntake({
        answers,
        config: {
          orgContext: "",
          clickupApiKey: "",
          useMock: true,
          strictness: 50,
        },
      });
      navigate("/learn", { state: { plan: response.plan } });
    } catch (error) {
      console.error("Intake submission failed:", error);
      setLoading(false);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return answers.role.trim() !== "";
      case 1:
        return answers.goals.trim() !== "";
      case 2:
        return answers.dailyWork.length > 0;
      case 3:
        return !!answers.learningStyle;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-4">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-slate-900">
            ClickUp Training Setup
          </h1>
          <p className="text-slate-600">
            Let's personalize your learning experience
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Step {currentStep + 1} of 5
            </span>
            <span className="text-sm text-slate-500">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form Steps */}
        <Card className="border border-slate-200 bg-white p-8 shadow-sm">
          {/* Step 0: Role */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  What's your role?
                </h2>
                <p className="text-sm text-slate-600">
                  Help us understand your position at your organization
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="text-sm font-medium">
                  Your role
                </Label>
                <Input
                  id="role"
                  placeholder="e.g., Project Manager, Product Owner, Team Lead"
                  value={answers.role}
                  onChange={handleRoleChange}
                  className="border-slate-200"
                />
              </div>
            </div>
          )}

          {/* Step 1: Goals */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  What are your goals?
                </h2>
                <p className="text-sm text-slate-600">
                  What do you want to accomplish with ClickUp?
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="goals" className="text-sm font-medium">
                  Your goals
                </Label>
                <Textarea
                  id="goals"
                  placeholder="e.g., Better project visibility, streamline team collaboration, reduce manual status reports..."
                  value={answers.goals}
                  onChange={handleGoalsChange}
                  className="min-h-32 border-slate-200"
                />
              </div>
            </div>
          )}

          {/* Step 2: Daily Work */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  What's your daily work?
                </h2>
                <p className="text-sm text-slate-600">
                  Select all that apply
                </p>
              </div>
              <div className="space-y-3">
                {DAILY_WORK_OPTIONS.map((task) => (
                  <label key={task} className="flex cursor-pointer items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={answers.dailyWork.includes(task)}
                      onChange={() => handleDailyWorkToggle(task)}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 text-blue-600"
                    />
                    <span className="text-sm text-slate-700">{task}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Learning Style */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  How do you like to learn?
                </h2>
                <p className="text-sm text-slate-600">
                  Choose your preferred learning approach
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {LEARNING_STYLES.map(({ label, value }) => (
                  <button
                    key={value}
                    onClick={() => handleLearningStyleChange(value)}
                    className={`rounded-lg border-2 p-6 text-center transition-all ${
                      answers.learningStyle === value
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="mb-2 text-xl">
                      {value === "show-me" && "👀"}
                      {value === "let-me-read" && "📖"}
                      {value === "let-me-try" && "🚀"}
                    </div>
                    <h3 className="font-semibold text-slate-900">{label}</h3>
                    <p className="mt-2 text-xs text-slate-600">
                      {value === "show-me" &&
                        "Visual walkthroughs and demonstrations"}
                      {value === "let-me-read" &&
                        "Written guides and documentation"}
                      {value === "let-me-try" &&
                        "Hands-on challenges and exercises"}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  Confirm your answers
                </h2>
                <p className="text-sm text-slate-600">
                  Review your information before we generate your training plan
                </p>
              </div>
              <div className="space-y-4 rounded-lg bg-slate-50 p-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Role
                  </p>
                  <p className="mt-1 text-slate-900">{answers.role}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Goals
                  </p>
                  <p className="mt-1 text-slate-900">{answers.goals}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Daily Work
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {answers.dailyWork.map((task) => (
                      <Badge key={task} variant="secondary">
                        {task}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Learning Style
                  </p>
                  <p className="mt-1 capitalize text-slate-900">
                    {answers.learningStyle.replace("-", " ")}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between gap-3">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="flex-1"
            >
              Back
            </Button>
            {currentStep < 4 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {loading ? "Generating plan..." : "Create Training Plan"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
