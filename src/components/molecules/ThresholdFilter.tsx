"use client";

import { useId } from "react";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";

export interface ThresholdFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export function ThresholdFilter({ value, onChange }: ThresholdFilterProps) {
  const inputId = useId();

  return (
    <div className="flex min-w-0 flex-wrap items-end gap-2">
      <div className="w-40 max-w-full">
        <label
          htmlFor={inputId}
          className="mb-1 block text-xs font-medium text-slate-600"
        >
          Minimum sales
        </label>
        <Input
          id={inputId}
          type="number"
          min={0}
          step={1000}
          inputMode="numeric"
          placeholder="e.g. 40000"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
      {value !== "" ? (
        <Button onClick={() => onChange("")}>Clear</Button>
      ) : null}
    </div>
  );
}
