import { Button } from "@/components/ui/button";

const DAILY_WORK_OPTIONS = [
  "Strategy & planning",
  "Meetings & alignment",
  "Reviewing work",
  "Project planning",
  "Communications",
  "Coding",
  "Design",
  "Hiring & people",
];

interface DailyWorkStepProps {
  value: string[];
  onChange: (items: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function DailyWorkStep({
  value,
  onChange,
  onNext,
  onBack,
}: DailyWorkStepProps) {
  function toggle(item: string) {
    if (value.includes(item)) {
      onChange(value.filter((v) => v !== item));
    } else if (value.length < 3) {
      onChange([...value, item]);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight">
          What fills up your typical day?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Pick up to 3 that take most of your time.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {DAILY_WORK_OPTIONS.map((item) => {
          const selected = value.includes(item);
          const disabled = !selected && value.length >= 3;
          return (
            <button
              key={item}
              onClick={() => toggle(item)}
              disabled={disabled}
              className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : disabled
                    ? "cursor-not-allowed border-border opacity-40"
                    : "border-border hover:border-primary/50 hover:bg-accent"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {value.length}/3 selected
      </p>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={value.length === 0}>
          Continue
        </Button>
      </div>
    </div>
  );
}
