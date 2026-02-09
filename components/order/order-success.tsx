"use client";

import { CheckCircle2 } from "lucide-react";

interface OrderSuccessProps {
  orderId: number;
  onNewOrder: () => void;
}

export function OrderSuccess({ orderId, onNewOrder }: OrderSuccessProps) {
  return (
    <div className="mx-auto max-w-md text-center">
      <div className="flex justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>
      </div>
      <h3 className="mt-6 font-serif text-2xl font-bold text-foreground md:text-3xl">
        Замовлення прийнято!
      </h3>
      <p className="mt-3 text-lg text-muted-foreground">
        {"Ваше замовлення"} <span className="font-bold text-primary">#{orderId}</span> {"прийнято."}
      </p>
      <p className="mt-1 text-muted-foreground">
        З вами зв'яжеться менеджер найближчим часом.
      </p>
      <button
        onClick={onNewOrder}
        className="mt-8 rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Нове замовлення
      </button>
    </div>
  );
}
