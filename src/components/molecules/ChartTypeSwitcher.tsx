import { Button } from "@/components/atoms/Button";
import type { ChartType } from "@/types/sales";

export interface ChartTypeSwitcherProps {
  options: ChartType[];
  selected: ChartType;
  onChange: (type: ChartType) => void;
}

const chartTypeLabels: Record<ChartType, string> = {
  bar: "Bar",
  line: "Line",
  pie: "Pie",
};

export function ChartTypeSwitcher({
  options,
  selected,
  onChange,
}: ChartTypeSwitcherProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Select chart type"
    >
      {options.map((type) => (
        <Button
          key={type}
          active={type === selected}
          aria-pressed={type === selected}
          onClick={() => onChange(type)}
        >
          {chartTypeLabels[type]}
        </Button>
      ))}
    </div>
  );
}
