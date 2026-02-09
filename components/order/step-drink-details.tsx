"use client";

import { useState } from "react";
import type { DrinkCategory } from "@/lib/types";
import { Beer, Wine, FlaskConical, Droplets, CupSoda } from "lucide-react";

interface StepDrinkDetailsProps {
  drinkCategory: DrinkCategory;
  onSelect: (subcategory: string, note: string) => void;
  onBack: () => void;
}

const alcoholicOptions = [
  { id: "beer", name: "Пиво", icon: Beer },
  { id: "wine", name: "Вино", icon: Wine },
  { id: "spirits", name: "Міцні напої", icon: FlaskConical },
];

const nonAlcoholicOptions = [
  { id: "mineral", name: "Мінеральні", icon: Droplets },
  { id: "sweet", name: "Солодкі", icon: CupSoda },
];

export function StepDrinkDetails({ drinkCategory, onSelect, onBack }: StepDrinkDetailsProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [note, setNote] = useState("");

  const options = drinkCategory === "alcoholic" ? alcoholicOptions : nonAlcoholicOptions;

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
            {drinkCategory === "alcoholic" ? "Алкогольні напої" : "Безалкогольні напої"}
          </h3>
          <p className="text-sm text-muted-foreground">Крок 4 з 5</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {options.map((opt) => {
          const Icon = opt.icon;
          return (
            <button
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`group flex flex-col items-center gap-3 rounded-xl border-2 bg-card p-6 transition-all hover:shadow-lg ${
                selected === opt.id
                  ? "border-primary shadow-md"
                  : "border-border hover:border-primary"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                  selected === opt.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                }`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <span className="font-semibold text-card-foreground">{opt.name}</span>
            </button>
          );
        })}
      </div>
      {selected && (
        <div className="mt-6 space-y-4 animate-content-in">
          <div>
            <label htmlFor="drink-note" className="block text-sm font-medium text-foreground mb-1.5">
              Бренд та кількість
            </label>
            <textarea
              id="drink-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Наприклад: Corona 2 шт, Budweiser 1 шт"
              className="w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
              rows={3}
            />
          </div>
          <button
            onClick={() => onSelect(selected, note)}
            className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Далі
          </button>
        </div>
      )}
    </div>
  );
}
