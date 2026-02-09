"use client";

import Image from "next/image";
import type { Product } from "@/lib/types";

interface StepReadyProductsProps {
  products: Product[];
  onSelect: (product: Product) => void;
  onBack: () => void;
}

export function StepReadyProducts({ products, onSelect, onBack }: StepReadyProductsProps) {
  const visibleProducts = products.filter((p) => p.visible);

  return (
    <div className="mx-auto max-w-4xl">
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
            Готові вироби
          </h3>
          <p className="text-sm text-muted-foreground">Оберіть виріб, який вам подобається</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <button
            key={product.id}
            onClick={() => onSelect(product)}
            className="group overflow-hidden rounded-xl border border-border bg-card text-left transition-all hover:shadow-lg hover:border-primary"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-card-foreground">{product.name}</h4>
              {product.description && (
                <p className="mt-1 text-sm text-muted-foreground">{product.description}</p>
              )}
              <p className="mt-2 text-lg font-bold text-primary">
                {product.price ? `${product.price} грн` : "Ціна за запитом"}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
