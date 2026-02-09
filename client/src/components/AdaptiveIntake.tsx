import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";
import type {
  IntakeQuestion,
  QuestionAnswer,
  AdaptiveIntakeResponse,
} from "../../../shared/types";
import { submitAdaptiveIntake } from "../services/api";

const DEFAULT_CONFIG = {
  orgContext: "",
  clickupApiKey: "",
  useMock: true,
  strictness: 50,
};

export function AdaptiveIntake() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<QuestionAnswer[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<IntakeQuestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Current answer state (before submission)
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);
  const [textValue, setTextValue] = useState("");
  const [sliderValue, setSliderValue] = useState<number>(0);

  // Prevent double-fetching on mount
  const hasFetched = useRef(false);

  const fetchNextQuestion = useCallback(
    async (currentAnswers: QuestionAnswer[]) => {
      setLoading(true);
      setError(null);

      try {
        const response: AdaptiveIntakeResponse = await submitAdaptiveIntake({
          conversationState: { answers: currentAnswers },
          config: DEFAULT_CONFIG,
        });

        if (response.type === "plan" && response.plan) {
          navigate("/learn", { state: { plan: response.plan } });
          return;
        }

        if (response.question) {
          setCurrentQuestion(response.question);
          // Reset input state for new question
          setSelectedValue(null);
          setSelectedMulti([]);
          setTextValue("");
          setSliderValue(response.question.min ?? 1);
        }
      } catch (_err) {
        setError("Something went wrong. Let's try that again.");
      } finally {
        setLoading(false);
      }
    },
    [navigate]
  );

  // Fetch first question on mount
  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    fetchNextQuestion([]);
  }, [fetchNextQuestion]);

  const getCurrentAnswer = (): string | string[] | number | null => {
    if (!currentQuestion) return null;

    switch (currentQuestion.type) {
      case "select":
        return selectedValue;
      case "multi-select":
        return selectedMulti.length > 0 ? selectedMulti : null;
      case "text":
        return textValue.trim() || null;
      case "slider":
        return sliderValue;
      default:
        return null;
    }
  };

  const canSubmit = getCurrentAnswer() !== null;

  const handleSubmitAnswer = () => {
    const answer = getCurrentAnswer();
    if (answer === null || !currentQuestion) return;

    const newAnswer: QuestionAnswer = {
      questionId: currentQuestion.id,
      question: currentQuestion.prompt,
      answer,
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);
    fetchNextQuestion(updatedAnswers);
  };

  const handleBack = () => {
    if (answers.length === 0) return;
    const previousAnswers = answers.slice(0, -1);
    setAnswers(previousAnswers);
    fetchNextQuestion(previousAnswers);
  };

  const handleRetry = () => {
    fetchNextQuestion(answers);
  };

  // Progress: approximate based on answer count / 7, capped at 90%
  const progressPercent = Math.min((answers.length / 7) * 100, 90);

  const formatAnswer = (answer: string | string[] | number): string => {
    if (Array.isArray(answer)) return answer.join(", ");
    return String(answer);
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
            Let's personalise your learning experience
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              {loading ? "Personalising..." : `Question ${answers.length + 1}`}
            </span>
            <span className="text-sm text-slate-500">
              {Math.round(progressPercent)}%
            </span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>

        {/* Previous answers as collapsed badges */}
        {answers.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {answers.map((a, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="max-w-[200px] truncate text-xs"
                title={`${a.question}: ${formatAnswer(a.answer)}`}
              >
                {formatAnswer(a.answer)}
              </Badge>
            ))}
          </div>
        )}

        {/* Main content area */}
        <Card className="border border-slate-200 bg-white p-8 shadow-sm">
          {/* Loading state */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
              <p className="text-sm text-slate-600">Personalising...</p>
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div className="space-y-6 text-center">
              <p className="text-slate-600">{error}</p>
              <Button onClick={handleRetry} className="bg-blue-600 hover:bg-blue-700">
                Try again
              </Button>
            </div>
          )}

          {/* Question */}
          {currentQuestion && !loading && !error && (
            <div className="space-y-6">
              <div>
                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  {currentQuestion.prompt}
                </h2>
                {currentQuestion.helperText && (
                  <p className="text-sm text-slate-500">
                    {currentQuestion.helperText}
                  </p>
                )}
              </div>

              {/* Select: card-style options */}
              {currentQuestion.type === "select" && currentQuestion.options && (
                <div className="space-y-3">
                  {currentQuestion.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSelectedValue(opt.value)}
                      className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                        selectedValue === opt.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="font-medium text-slate-900">{opt.label}</div>
                      {opt.description && (
                        <div className="mt-1 text-sm text-slate-600">
                          {opt.description}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Multi-select: checkbox-style options */}
              {currentQuestion.type === "multi-select" && currentQuestion.options && (
                <div className="space-y-3">
                  {currentQuestion.options.map((opt) => {
                    const isChecked = selectedMulti.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        onClick={() =>
                          setSelectedMulti((prev) =>
                            isChecked
                              ? prev.filter((v) => v !== opt.value)
                              : [...prev, opt.value]
                          )
                        }
                        className={`flex w-full items-start gap-3 rounded-lg border-2 p-4 text-left transition-all ${
                          isChecked
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors ${
                            isChecked
                              ? "border-blue-500 bg-blue-500 text-white"
                              : "border-slate-300"
                          }`}
                        >
                          {isChecked && (
                            <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                              <path
                                d="M2 6l3 3 5-5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-slate-900">{opt.label}</div>
                          {opt.description && (
                            <div className="mt-1 text-sm text-slate-600">
                              {opt.description}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Text input */}
              {currentQuestion.type === "text" && (
                <div className="space-y-2">
                  <Label htmlFor="text-answer" className="sr-only">
                    Your answer
                  </Label>
                  <Input
                    id="text-answer"
                    placeholder={currentQuestion.placeholder || "Type your answer..."}
                    value={textValue}
                    onChange={(e) => setTextValue(e.target.value)}
                    className="border-slate-200"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && canSubmit) handleSubmitAnswer();
                    }}
                  />
                </div>
              )}

              {/* Slider */}
              {currentQuestion.type === "slider" && (
                <div className="space-y-4">
                  <div className="text-center">
                    <span className="text-3xl font-bold text-blue-600">
                      {sliderValue}
                    </span>
                  </div>
                  <Slider
                    min={currentQuestion.min ?? 1}
                    max={currentQuestion.max ?? 50}
                    value={[sliderValue]}
                    onValueChange={([val]: number[]) => setSliderValue(val)}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{currentQuestion.min ?? 1}</span>
                    <span>{currentQuestion.max ?? 50}</span>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-8 flex justify-between gap-3">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={answers.length === 0}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={!canSubmit}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
