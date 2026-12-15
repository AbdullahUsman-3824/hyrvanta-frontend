"use client";

import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
}

const STEPS = [
  { id: 1, label: "Basic info" },
  { id: 2, label: "Requirements" },
  { id: 3, label: "AI settings" },
  { id: 4, label: "Review & post" },
];

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <ol className="flex w-full items-center py-4 sm:justify-center">
      {STEPS.map((step, index) => {
        const isActive = currentStep === step.id;
        const isComplete = currentStep > step.id;
        const isLast = index === STEPS.length - 1;

        return (
          <li
            key={step.id}
            aria-current={isActive ? "step" : undefined}
            className={`flex items-center ${isLast ? "" : "min-w-0 flex-1 sm:flex-none"}`}
          >
            <div className="flex shrink-0 items-center gap-2">
              <div
                className={`
                  flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium transition
                  ${
                    isComplete
                      ? "bg-success/15 text-green-800"
                      : isActive
                        ? "bg-primary text-midnight"
                        : "bg-muted border border-border text-muted-foreground"
                  }
                `}
              >
                {isComplete ? <Check className="h-3 w-3" /> : step.id}
              </div>

              {/* On phones only the active step shows its label */}
              <span
                className={`
                  whitespace-nowrap text-sm transition-colors
                  ${isActive ? "inline" : "hidden sm:inline"}
                  ${
                    isActive
                      ? "text-primary-dark font-medium"
                      : isComplete
                        ? "text-green-800"
                        : "text-muted-foreground"
                  }
                `}
              >
                {step.label}
              </span>
            </div>

            {!isLast && (
              <div
                className={`
                  mx-1.5 h-px min-w-2 flex-1 rounded-full transition-colors sm:mx-2 sm:w-10 sm:flex-none
                  ${isComplete ? "bg-success/40" : "bg-border"}
                `}
                aria-hidden
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}