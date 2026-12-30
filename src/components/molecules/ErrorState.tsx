import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";

export interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <Card>
      <div
        role="alert"
        className="flex flex-col items-center gap-4 py-8 text-center"
      >
        <div className="space-y-1">
          <p className="text-base font-semibold text-slate-900">
            Unable to load sales data
          </p>
          <p className="text-sm text-slate-500">{message}</p>
        </div>
        <Button onClick={onRetry}>Try again</Button>
      </div>
    </Card>
  );
}
