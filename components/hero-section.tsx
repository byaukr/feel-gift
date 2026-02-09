"use client";

import Image from "next/image";

interface HeroSectionProps {
  onStartOrder: () => void;
}

export function HeroSection({ onStartOrder }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bouquet.jpg"
          alt="Їстівний букет Feel Gift"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center md:py-36">
        <h2 className="font-serif text-4xl font-bold text-foreground md:text-6xl text-balance">
          Подаруй емоції
        </h2>
        <p className="mt-4 max-w-lg text-lg text-foreground/80 leading-relaxed text-pretty">
          Їстівні букети, корзини та сумки ручної роботи. 
          Кожен подарунок створюється з любов'ю спеціально для вас.
        </p>
        <button
          onClick={onStartOrder}
          className="mt-8 rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:scale-105 active:scale-95"
        >
          Замовити подарунок
        </button>
      </div>
    </section>
  );
}
