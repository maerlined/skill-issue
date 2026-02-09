import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const SUGGESTIONS = [
  "Get my team onboarded fast",
  "Organize projects better",
  "Track progress across teams",
  "Automate repetitive work",
  "Improve team communication",
];

interface GoalsStepProps {
  value: string;
  onChange: (goals: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export function GoalsStep({
  value,
  onChange,
  onSubmit,
  onBack,
  isSubmitting,
}: GoalsStepProps) {
  function addSuggestion(suggestion: string) {
    const current = value.trim();
    if (current.includes(suggestion)) return;
    onChange(current ? `${current}, ${suggestion.toLowerCase()}` : suggestion);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight">
          What are you hoping to accomplish?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Tell us in your own words, or pick from the suggestions below.
        </p>
      </div>

      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. I want to get my whole team set up and tracking projects by next week..."
        className="min-h-24"
      />

      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => addSuggestion(s)}
            className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack} disabled={isSubmitting}>
          Back
        </Button>
        <Button onClick={onSubmit} disabled={!value.trim() || isSubmitting}>
          {isSubmitting ? "Building your plan..." : "Build my learning path"}
        </Button>
      </div>
    </div>
  );
}
