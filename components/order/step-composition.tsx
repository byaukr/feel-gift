"use client";

import type { CompositionForm } from "@/lib/types";
import Image from "next/image";

interface StepCompositionProps {
  onSelect: (form: CompositionForm) => void;
  onBack: () => void;
}

const compositions: { id: CompositionForm; name: string; image: string }[] = [
  { id: "bouquet", name: "Букет", image: "/images/product-meat.jpg" },
  { id: "basket", name: "Корзина", image: "/images/product-basket.jpg" },
  { id: "bag", name: "Сумка", image: "/images/product-bag.jpg" },
];

export function StepComposition({ onSelect, onBack }: StepCompositionProps) {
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
            Форма композиції
          </h3>
          <p className="text-sm text-muted-foreground">Крок 1 з 5</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {compositions.map((comp) => (
          <button
            key={comp.id}
            onClick={() => onSelect(comp.id)}
            className="group overflow-hidden rounded-xl border-2 border-border bg-card transition-all hover:border-primary hover:shadow-lg"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={comp.image || "/placeholder.svg"}
                alt={comp.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="p-4 text-center">
              <span className="text-lg font-semibold text-card-foreground">{comp.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
