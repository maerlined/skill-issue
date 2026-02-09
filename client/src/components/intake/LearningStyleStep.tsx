import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { LearningStyle } from "../../../../shared/types";
import { Eye, BookOpen, MousePointerClick } from "lucide-react";

const STYLES: { id: LearningStyle; title: string; description: string; icon: typeof Eye }[] = [
  {
    id: "show-me",
    title: "Show me how",
    description: "Walk me through it step by step with visuals and examples.",
    icon: Eye,
  },
  {
    id: "let-me-read",
    title: "Let me read about it",
    description: "Give me a clear explanation I can study at my own pace.",
    icon: BookOpen,
  },
  {
    id: "let-me-try",
    title: "Let me try it",
    description: "Point me in the right direction and let me figure it out.",
    icon: MousePointerClick,
  },
];

interface LearningStyleStepProps {
  value: LearningStyle | "";
  onChange: (style: LearningStyle) => void;
  onNext: () => void;
  onBack: () => void;
}

export function LearningStyleStep({
  value,
  onChange,
  onNext,
  onBack,
}: LearningStyleStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight">
          How do you learn best?
        </h2>
        <p className="mt-2 text-muted-foreground">
          We'll tailor your learning path to match your style.
        </p>
      </div>

      <div className="grid gap-3">
        {STYLES.map(({ id, title, description, icon: Icon }) => (
          <Card
            key={id}
            onClick={() => onChange(id)}
            className={`cursor-pointer transition-colors ${
              value === id
                ? "border-primary ring-2 ring-primary/20"
                : "hover:border-primary/50"
            }`}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <Icon className="size-5 text-muted-foreground" />
                <div>
                  <CardTitle className="text-base">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={!value}>
          Continue
        </Button>
      </div>
    </div>
  );
}
