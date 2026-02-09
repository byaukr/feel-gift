"use client";

import type { OrderType } from "@/lib/types";
import { Package, Wrench } from "lucide-react";

interface StepOrderTypeProps {
  onSelect: (type: OrderType) => void;
}

export function StepOrderType({ onSelect }: StepOrderTypeProps) {
  return (
    <div className="mx-auto max-w-2xl">
      <h3 className="font-serif text-2xl font-bold text-center text-foreground md:text-3xl text-balance">
        Оберіть тип замовлення
      </h3>
      <p className="mt-2 text-center text-muted-foreground">
        Оберіть готовий виріб або створіть власну композицію
      </p>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          onClick={() => onSelect("ready")}
          className="group flex flex-col items-center gap-4 rounded-xl border-2 border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Package className="h-8 w-8" />
          </div>
          <div className="text-center">
            <span className="block text-lg font-semibold text-card-foreground">
              Готові вироби
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Оберіть з нашої колекції
            </span>
          </div>
        </button>
        <button
          onClick={() => onSelect("custom")}
          className="group flex flex-col items-center gap-4 rounded-xl border-2 border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
            <Wrench className="h-8 w-8" />
          </div>
          <div className="text-center">
            <span className="block text-lg font-semibold text-card-foreground">
              Зроби сам
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Створіть власну композицію
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
