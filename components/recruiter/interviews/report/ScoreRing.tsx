import { scoreTone } from "./reportUtils";

interface ScoreRingProps {
  percentage: number;
  score: number | null;
  maxScore: number | null;
}

/** Circular final-score gauge. */
export default function ScoreRing({ percentage, score, maxScore }: ScoreRingProps) {
  const value = Math.max(0, Math.min(100, Math.round(percentage)));
  const tone = scoreTone(value);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      className="relative h-36 w-36 shrink-0"
      role="img"
      aria-label={`Final score ${value} percent`}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#E8EDF7" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={tone.stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - value / 100)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-syne text-3xl font-bold ${tone.text}`}>{value}%</span>
        {/* Points only add information when the scale is not already out of 100. */}
        {score != null && maxScore != null && maxScore !== 100 && (
          <span className="text-xs text-slate-500">
            {score}/{maxScore} pts
          </span>
        )}
      </div>
    </div>
  );
}
