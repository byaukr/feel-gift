"use client";

import type { DrinkCategory } from "@/lib/types";
import { Wine, GlassWater } from "lucide-react";

interface StepDrinksProps {
  onSelect: (category: DrinkCategory) => void;
  onBack: () => void;
}

export function StepDrinks({ onSelect, onBack }: StepDrinksProps) {
  return (
    <div className="mx-auto max-w-2xl">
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
            Напої
          </h3>
          <p className="text-sm text-muted-foreground">Крок 2 з 5</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          onClick={() => onSelect("alcoholic")}
          className="group flex flex-col items-center gap-4 rounded-xl border-2 border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Wine className="h-8 w-8" />
          </div>
          <span className="text-lg font-semibold text-card-foreground">З алкогольними</span>
        </button>
        <button
          onClick={() => onSelect("non-alcoholic")}
          className="group flex flex-col items-center gap-4 rounded-xl border-2 border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
            <GlassWater className="h-8 w-8" />
          </div>
          <span className="text-lg font-semibold text-card-foreground">Безалкогольні</span>
        </button>
      </div>
    </div>
  );
}
