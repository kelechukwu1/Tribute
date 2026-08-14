"use client";

import { useMemo } from "react";

interface PasswordStrengthIndicatorProps {
  password: string;
}

interface Rule {
  label: string;
  test: (pw: string) => boolean;
}

const RULES: Rule[] = [
  { label: "At least 8 characters", test: (pw) => pw.length >= 8 },
  { label: "One uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
  { label: "One lowercase letter", test: (pw) => /[a-z]/.test(pw) },
  { label: "One number", test: (pw) => /[0-9]/.test(pw) },
  { label: "One special character", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

const getStrength = (passed: number): { label: string; color: string; bars: number } => {
  if (passed <= 1) return { label: "Very Weak", color: "bg-red-500", bars: 1 };
  if (passed === 2) return { label: "Weak", color: "bg-orange-400", bars: 2 };
  if (passed === 3) return { label: "Fair", color: "bg-yellow-400", bars: 3 };
  if (passed === 4) return { label: "Strong", color: "bg-emerald-400", bars: 4 };
  return { label: "Very Strong", color: "bg-emerald-500", bars: 5 };
};

export const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
  const results = useMemo(() => RULES.map((rule) => rule.test(password)), [password]);
  const passedCount = results.filter(Boolean).length;
  const strength = getStrength(passedCount);

  if (!password) return null;

  return (
    <div className="space-y-3 mt-2">
      {/* Strength bars */}
      <div className="flex gap-1.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${i < strength.bars ? strength.color : "bg-muted"
              }`}
          />
        ))}
      </div>

      <p className={`text-xs font-medium ${strength.bars >= 4 ? "text-emerald-600" : "text-muted-foreground"}`}>
        {strength.label}
      </p>

      {/* Rule checklist */}
      <ul className="space-y-1">
        {RULES.map((rule, i) => (
          <li key={i} className={`text-xs flex items-center gap-2 transition-colors ${results[i] ? "text-emerald-600" : "text-muted-foreground"}`}>
            <span className={`size-3.5 rounded-full flex items-center justify-center text-[9px] shrink-0 transition-all ${results[i] ? "bg-emerald-500 text-white" : "border border-muted-foreground/40"}`}>
              {results[i] ? "✓" : ""}
            </span>
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
};
