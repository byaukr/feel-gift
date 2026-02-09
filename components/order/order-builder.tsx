"use client";

import { useState, useEffect } from "react";
import type { OrderType, Product, CustomOrder, CompositionForm, DrinkCategory, SetType, ConstructorItem } from "@/lib/types";
import { getProducts, getConstructorItems, getOrders, saveOrders, getNextOrderId, getSettings } from "@/lib/store";

import { StepOrderType } from "./step-order-type";
import { StepReadyProducts } from "./step-ready-products";
import { StepComposition } from "./step-composition";
import { StepDrinks } from "./step-drinks";
import { StepSetType } from "./step-set-type";
import { StepDrinkDetails } from "./step-drink-details";
import { StepItemsSelection } from "./step-items-selection";
import { OrderSummary } from "./order-summary";
import { OrderSuccess } from "./order-success";

type Step =
  | "type"
  | "ready-products"
  | "composition"
  | "drinks"
  | "set-type"
  | "drink-details"
  | "items"
  | "summary"
  | "success";

export function OrderBuilder() {
  const [step, setStep] = useState<Step>("type");
  const [orderType, setOrderType] = useState<OrderType | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>();
  const [products, setProducts] = useState<Product[]>([]);
  const [constructorItems, setConstructorItems] = useState<ConstructorItem[]>([]);
  const [maxSelections, setMaxSelections] = useState(8);
  const [orderId, setOrderId] = useState<number>(0);
  const [customOrder, setCustomOrder] = useState<CustomOrder>({
    compositionForm: null,
    drinkCategory: null,
    setType: null,
    drinkSubcategory: null,
    drinkNote: "",
    selectedItems: [],
    wishes: "",
  });

  useEffect(() => {
    setProducts(getProducts());
    setConstructorItems(getConstructorItems());
    const settings = getSettings();
    setMaxSelections(settings.maxSelections);
  }, []);

  const resetOrder = () => {
    setStep("type");
    setOrderType(null);
    setSelectedProduct(undefined);
    setCustomOrder({
      compositionForm: null,
      drinkCategory: null,
      setType: null,
      drinkSubcategory: null,
      drinkNote: "",
      selectedItems: [],
      wishes: "",
    });
  };

  const handleOrderTypeSelect = (type: OrderType) => {
    setOrderType(type);
    if (type === "ready") {
      setStep("ready-products");
    } else {
      setStep("composition");
    }
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setStep("summary");
  };

  const handleCompositionSelect = (form: CompositionForm) => {
    setCustomOrder((prev) => ({ ...prev, compositionForm: form }));
    setStep("drinks");
  };

  const handleDrinksSelect = (category: DrinkCategory) => {
    setCustomOrder((prev) => ({ ...prev, drinkCategory: category }));
    setStep("set-type");
  };

  const handleSetTypeSelect = (type: SetType) => {
    setCustomOrder((prev) => ({ ...prev, setType: type }));
    setStep("drink-details");
  };

  const handleDrinkDetailsSelect = (subcategory: string, note: string) => {
    setCustomOrder((prev) => ({
      ...prev,
      drinkSubcategory: subcategory,
      drinkNote: note,
    }));
    setStep("items");
  };

  const handleItemsConfirm = (selectedIds: string[], wishes: string) => {
    setCustomOrder((prev) => ({
      ...prev,
      selectedItems: selectedIds,
      wishes: wishes,
    }));
    setStep("summary");
  };

  const handleConfirm = (name: string, phone: string) => {
    const newOrderId = getNextOrderId();
    const orders = getOrders();
    orders.push({
      id: newOrderId,
      type: orderType!,
      productId: selectedProduct?.id,
      customOrder: orderType === "custom" ? customOrder : undefined,
      customerName: name,
      customerPhone: phone,
      date: new Date().toISOString(),
      status: "new",
      managerNote: "",
    });
    saveOrders(orders);
    setOrderId(newOrderId);
    setStep("success");
  };

  // Progress indicator
  const getProgress = () => {
    if (orderType === "ready") {
      const steps: Step[] = ["type", "ready-products", "summary"];
      return { current: steps.indexOf(step) + 1, total: steps.length };
    }
    const steps: Step[] = ["type", "composition", "drinks", "set-type", "drink-details", "items", "summary"];
    return { current: steps.indexOf(step) + 1, total: steps.length };
  };

  const progress = getProgress();
  const showProgress = step !== "type" && step !== "success";

  return (
    <section id="order-section" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      {showProgress && (
        <div className="mb-8 mx-auto max-w-md">
          <div className="h-1.5 w-full rounded-full bg-secondary">
            <div
              className="h-1.5 rounded-full bg-primary transition-all duration-500"
              style={{ width: `${(progress.current / progress.total) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="animate-content-in">
        {step === "type" && <StepOrderType onSelect={handleOrderTypeSelect} />}
        {step === "ready-products" && (
          <StepReadyProducts
            products={products}
            onSelect={handleProductSelect}
            onBack={() => setStep("type")}
          />
        )}
        {step === "composition" && (
          <StepComposition
            onSelect={handleCompositionSelect}
            onBack={() => setStep("type")}
          />
        )}
        {step === "drinks" && (
          <StepDrinks
            onSelect={handleDrinksSelect}
            onBack={() => setStep("composition")}
          />
        )}
        {step === "set-type" && (
          <StepSetType
            onSelect={handleSetTypeSelect}
            onBack={() => setStep("drinks")}
          />
        )}
        {step === "drink-details" && customOrder.drinkCategory && (
          <StepDrinkDetails
            drinkCategory={customOrder.drinkCategory}
            onSelect={handleDrinkDetailsSelect}
            onBack={() => setStep("set-type")}
          />
        )}
        {step === "items" && customOrder.setType && (
          <StepItemsSelection
            setType={customOrder.setType}
            items={constructorItems}
            maxSelections={maxSelections}
            onConfirm={handleItemsConfirm}
            onBack={() => setStep("drink-details")}
          />
        )}
        {step === "summary" && orderType && (
          <OrderSummary
            orderType={orderType}
            selectedProduct={selectedProduct}
            customOrder={orderType === "custom" ? customOrder : undefined}
            constructorItems={constructorItems}
            onConfirm={handleConfirm}
            onBack={() => {
              if (orderType === "ready") setStep("ready-products");
              else setStep("items");
            }}
          />
        )}
        {step === "success" && (
          <OrderSuccess orderId={orderId} onNewOrder={resetOrder} />
        )}
      </div>
    </section>
  );
}
