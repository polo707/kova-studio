"use client";

import { SIZES, type Size } from "@/lib/products";

export function SizePicker({
  value,
  onChange,
  label,
  size = "md",
  invalid = false,
  className = "",
}: {
  value: Size | null;
  onChange: (size: Size) => void;
  label: string;
  size?: "sm" | "md";
  invalid?: boolean;
  className?: string;
}) {
  const box = size === "sm" ? "h-8 min-w-8 px-2 text-[11px]" : "h-10 min-w-11 px-3 text-xs";
  return (
    <div role="radiogroup" aria-label={label} className={`flex gap-1.5 ${className}`}>
      {SIZES.map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option)}
            className={`inline-flex items-center justify-center rounded-full border font-medium tracking-wide outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 ${box} ${
              selected
                ? "border-foreground bg-foreground text-background"
                : invalid
                  ? "border-foreground/40 bg-card text-foreground"
                  : "border-border bg-card text-foreground hover:border-foreground/50"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
