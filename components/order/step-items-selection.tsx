"use client";

import { useState } from "react";
import type { SetType, ConstructorItem } from "@/lib/types";
import { Check } from "lucide-react";

interface StepItemsSelectionProps {
  setType: SetType;
  items: ConstructorItem[];
  maxSelections: number;
  onConfirm: (selectedIds: string[], wishes: string) => void;
  onBack: () => void;
}

const setTypeLabels: Record<SetType, string> = {
  meat: "М'ясний набір",
  fish: "Рибний набір",
  candy: "Солодощі",
};

export function StepItemsSelection({
  setType,
  items,
  maxSelections,
  onConfirm,
  onBack,
}: StepItemsSelectionProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [wishes, setWishes] = useState("");

  const relevantItems = items.filter((item) => {
    if (setType === "meat") return item.category === "meat" || item.category === "cheese";
    if (setType === "fish") return item.category === "fish";
    return item.category === "candy";
  }).filter((item) => item.visible);

  const meatItems = relevantItems.filter((i) => i.category === "meat");
  const cheeseItems = relevantItems.filter((i) => i.category === "cheese");
  const otherItems = relevantItems.filter(
    (i) => i.category !== "meat" && i.category !== "cheese"
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= maxSelections) return prev;
      return [...prev, id];
    });
  };

  const renderItemGrid = (sectionItems: ConstructorItem[], title?: string) => (
    <div>
      {title && (
        <h4 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          {title}
        </h4>
      )}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
        {sectionItems.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => toggleItem(item.id)}
              disabled={!isSelected && selectedIds.length >= maxSelections}
              className={`relative flex items-center gap-2 rounded-lg border-2 px-3 py-3 text-left text-sm transition-all ${
                isSelected
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-card text-card-foreground hover:border-primary/50 disabled:opacity-40 disabled:cursor-not-allowed"
              }`}
            >
              <div
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card"
                }`}
              >
                {isSelected && <Check className="h-3 w-3" />}
              </div>
              <span className="leading-tight">{item.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center gap-4 mb-4">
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
            {setTypeLabels[setType]}
          </h3>
          <p className="text-sm text-muted-foreground">Крок 5 з 5</p>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between rounded-lg bg-secondary px-4 py-2">
        <span className="text-sm text-secondary-foreground">Обрано позицій:</span>
        <span className={`text-sm font-bold ${selectedIds.length >= maxSelections ? "text-accent" : "text-primary"}`}>
          {selectedIds.length} / {maxSelections}
        </span>
      </div>

      <div className="space-y-6">
        {setType === "meat" && (
          <>
            {renderItemGrid(meatItems, "М'ясні вироби")}
            {renderItemGrid(cheeseItems, "Сири")}
          </>
        )}
        {setType !== "meat" && renderItemGrid(otherItems)}
      </div>

      <div className="mt-6">
        <label htmlFor="wishes" className="block text-sm font-medium text-foreground mb-1.5">
          Побажання
        </label>
        <textarea
          id="wishes"
          value={wishes}
          onChange={(e) => setWishes(e.target.value)}
          placeholder="Ваші побажання щодо замовлення..."
          className="w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
          rows={3}
        />
      </div>

      <button
        onClick={() => onConfirm(selectedIds, wishes)}
        disabled={selectedIds.length === 0}
        className="mt-6 w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Перейти до підтвердження
      </button>
    </div>
  );
}
