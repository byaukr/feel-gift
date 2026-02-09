"use client";

import { useState } from "react";
import type { Product, ConstructorItem, CustomOrder, SetType, CompositionForm, DrinkCategory } from "@/lib/types";

interface OrderSummaryProps {
  orderType: "ready" | "custom";
  selectedProduct?: Product;
  customOrder?: CustomOrder;
  constructorItems: ConstructorItem[];
  onConfirm: (name: string, phone: string) => void;
  onBack: () => void;
}

const compositionLabels: Record<CompositionForm, string> = {
  bouquet: "Букет",
  basket: "Корзина",
  bag: "Сумка",
};

const drinkCategoryLabels: Record<DrinkCategory, string> = {
  alcoholic: "Алкогольні",
  "non-alcoholic": "Безалкогольні",
};

const setTypeLabels: Record<SetType, string> = {
  meat: "М'ясний",
  fish: "Рибний",
  candy: "Цукерки",
};

const drinkSubLabels: Record<string, string> = {
  beer: "Пиво",
  wine: "Вино",
  spirits: "Міцні напої",
  mineral: "Мінеральні",
  sweet: "Солодкі",
};

export function OrderSummary({
  orderType,
  selectedProduct,
  customOrder,
  constructorItems,
  onConfirm,
  onBack,
}: OrderSummaryProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"review" | "contact">("review");

  const getSelectedItemNames = () => {
    if (!customOrder) return [];
    return customOrder.selectedItems
      .map((id) => constructorItems.find((i) => i.id === id)?.name)
      .filter(Boolean);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={step === "contact" ? () => setStep("review") : onBack}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Назад"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
          {step === "review" ? "Ваше замовлення" : "Контактні дані"}
        </h3>
      </div>

      {step === "review" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            {orderType === "ready" && selectedProduct && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Тип</span>
                  <span className="font-medium text-card-foreground">Готовий виріб</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Назва</span>
                  <span className="font-medium text-card-foreground">{selectedProduct.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Ціна</span>
                  <span className="text-lg font-bold text-primary">
                    {selectedProduct.price ? `${selectedProduct.price} грн` : "Ціна за запитом"}
                  </span>
                </div>
              </div>
            )}

            {orderType === "custom" && customOrder && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Тип</span>
                  <span className="font-medium text-card-foreground">Конструктор</span>
                </div>
                {customOrder.compositionForm && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Форма</span>
                    <span className="font-medium text-card-foreground">
                      {compositionLabels[customOrder.compositionForm]}
                    </span>
                  </div>
                )}
                {customOrder.drinkCategory && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Напої</span>
                    <span className="font-medium text-card-foreground">
                      {drinkCategoryLabels[customOrder.drinkCategory]}
                    </span>
                  </div>
                )}
                {customOrder.drinkSubcategory && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Тип напоїв</span>
                    <span className="font-medium text-card-foreground">
                      {drinkSubLabels[customOrder.drinkSubcategory] || customOrder.drinkSubcategory}
                    </span>
                  </div>
                )}
                {customOrder.drinkNote && (
                  <div>
                    <span className="text-sm text-muted-foreground">Примітка до напоїв</span>
                    <p className="mt-1 text-sm text-card-foreground">{customOrder.drinkNote}</p>
                  </div>
                )}
                {customOrder.setType && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Набір</span>
                    <span className="font-medium text-card-foreground">
                      {setTypeLabels[customOrder.setType]}
                    </span>
                  </div>
                )}
                {customOrder.selectedItems.length > 0 && (
                  <div>
                    <span className="text-sm text-muted-foreground">Обрані позиції:</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {getSelectedItemNames().map((itemName, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                        >
                          {itemName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {customOrder.wishes && (
                  <div>
                    <span className="text-sm text-muted-foreground">Побажання</span>
                    <p className="mt-1 text-sm text-card-foreground">{customOrder.wishes}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            onClick={() => setStep("contact")}
            className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Підтвердити замовлення
          </button>
        </div>
      )}

      {step === "contact" && (
        <div className="space-y-4 animate-content-in">
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div>
              <label htmlFor="customer-name" className="block text-sm font-medium text-foreground mb-1.5">
                Ваше ім'я
              </label>
              <input
                id="customer-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ім'я"
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label htmlFor="customer-phone" className="block text-sm font-medium text-foreground mb-1.5">
                Номер телефону
              </label>
              <input
                id="customer-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+380 ..."
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>
          <button
            onClick={() => onConfirm(name, phone)}
            disabled={!name.trim() || !phone.trim()}
            className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Оформити замовлення
          </button>
        </div>
      )}
    </div>
  );
}
