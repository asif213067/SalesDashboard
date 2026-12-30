import { Button } from "@/components/atoms/Button";
import type { SalesYear } from "@/types/sales";

export interface YearSelectorProps {
  years: SalesYear[];
  selected: SalesYear;
  onChange: (year: SalesYear) => void;
}

export function YearSelector({
  years,
  selected,
  onChange,
}: YearSelectorProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Select sales year"
    >
      {years.map((year) => (
        <Button
          key={year}
          active={year === selected}
          aria-pressed={year === selected}
          onClick={() => onChange(year)}
        >
          {year}
        </Button>
      ))}
    </div>
  );
}
