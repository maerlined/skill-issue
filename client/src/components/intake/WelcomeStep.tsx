import { Button } from "@/components/ui/button";

interface WelcomeStepProps {
  onNext: () => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-3xl font-bold tracking-tight">
        Welcome to your personal learning path
      </h2>
      <p className="max-w-md text-lg text-muted-foreground">
        We'll ask a few quick questions so we can build a learning experience
        that fits the way you actually work. It only takes a minute.
      </p>
      <Button size="lg" onClick={onNext}>
        Get started
      </Button>
    </div>
  );
}
