import { Button } from "@/components/ui/button";

const ROLES = [
  "CEO / Founder",
  "Manager",
  "Engineer",
  "Designer",
  "Marketing",
  "Operations",
  "Sales",
  "Support",
  "Other",
];

interface RoleStepProps {
  value: string;
  onChange: (role: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function RoleStep({ value, onChange, onNext, onBack }: RoleStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight">
          What best describes your role?
        </h2>
        <p className="mt-2 text-muted-foreground">
          This helps us focus on the features that matter most to you.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {ROLES.map((role) => (
          <button
            key={role}
            onClick={() => onChange(role)}
            className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
              value === role
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:border-primary/50 hover:bg-accent"
            }`}
          >
            {role}
          </button>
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
