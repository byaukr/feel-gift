"use client";

import type { SetType } from "@/lib/types";
import { Beef, Fish, Candy } from "lucide-react";

interface StepSetTypeProps {
  onSelect: (type: SetType) => void;
  onBack: () => void;
}

export function StepSetType({ onSelect, onBack }: StepSetTypeProps) {
  const sets: { id: SetType; name: string; icon: typeof Beef }[] = [
    { id: "meat", name: "М'ясний", icon: Beef },
    { id: "fish", name: "Рибний", icon: Fish },
    { id: "candy", name: "Цукерки", icon: Candy },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Назад"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
            Тип набору
          </h3>
          <p className="text-sm text-muted-foreground">Крок 3 з 5</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {sets.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              className="group flex flex-col items-center gap-4 rounded-xl border-2 border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-8 w-8" />
              </div>
              <span className="text-lg font-semibold text-card-foreground">{s.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
