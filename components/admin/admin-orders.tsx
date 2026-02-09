"use client";

import { useState, useEffect } from "react";
import type { Order, ConstructorItem } from "@/lib/types";
import { getOrders, saveOrders, getConstructorItems } from "@/lib/store";
import { Download, MessageSquare } from "lucide-react";

const statusLabels: Record<string, string> = {
  new: "Нове",
  "in-progress": "В роботі",
  completed: "Завершене",
};

const statusColors: Record<string, string> = {
  new: "bg-accent/10 text-accent",
  "in-progress": "bg-primary/10 text-primary",
  completed: "bg-muted text-muted-foreground",
};

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [items, setItems] = useState<ConstructorItem[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [noteInput, setNoteInput] = useState("");

  useEffect(() => {
    setOrders(getOrders());
    setItems(getConstructorItems());
  }, []);

  const updateStatus = (orderId: number, status: Order["status"]) => {
    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, status } : o
    );
    setOrders(updated);
    saveOrders(updated);
  };

  const addNote = (orderId: number) => {
    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, managerNote: noteInput } : o
    );
    setOrders(updated);
    saveOrders(updated);
    setNoteInput("");
  };

  const exportCSV = () => {
    const header = "ID,Date,Name,Phone,Type,Status,Note\n";
    const rows = orders
      .map(
        (o) =>
          `${o.id},${new Date(o.date).toLocaleDateString("uk")},${o.customerName},${o.customerPhone},${o.type},${statusLabels[o.status]},${o.managerNote}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const getItemName = (id: string) => items.find((i) => i.id === id)?.name || id;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-xl font-bold text-foreground">
          Замовлення ({orders.length})
        </h2>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <Download className="h-4 w-4" />
          Експорт CSV
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">Замовлень поки немає</p>
        </div>
      ) : (
        <div className="space-y-3">
          {[...orders].reverse().map((order) => (
            <div key={order.id} className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                className="flex w-full items-center justify-between p-4 text-left"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-bold text-primary">
                    #{order.id}
                  </span>
                  <div>
                    <span className="block text-sm font-semibold text-card-foreground">
                      {order.customerName}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {new Date(order.date).toLocaleString("uk")}
                    </span>
                  </div>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[order.status]}`}>
                  {statusLabels[order.status]}
                </span>
              </button>

              {expandedId === order.id && (
                <div className="border-t border-border p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Телефон:</span>
                      <a href={`tel:${order.customerPhone}`} className="ml-2 font-medium text-primary">
                        {order.customerPhone}
                      </a>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Тип:</span>
                      <span className="ml-2 font-medium text-card-foreground">
                        {order.type === "ready" ? "Готовий виріб" : "Конструктор"}
                      </span>
                    </div>
                  </div>

                  {order.customOrder && (
                    <div className="space-y-2 text-sm">
                      {order.customOrder.compositionForm && (
                        <p className="text-card-foreground">
                          <span className="text-muted-foreground">Форма:</span>{" "}
                          {order.customOrder.compositionForm}
                        </p>
                      )}
                      {order.customOrder.drinkCategory && (
                        <p className="text-card-foreground">
                          <span className="text-muted-foreground">Напої:</span>{" "}
                          {order.customOrder.drinkCategory}
                          {order.customOrder.drinkSubcategory && ` / ${order.customOrder.drinkSubcategory}`}
                        </p>
                      )}
                      {order.customOrder.drinkNote && (
                        <p className="text-card-foreground">
                          <span className="text-muted-foreground">Примітка:</span>{" "}
                          {order.customOrder.drinkNote}
                        </p>
                      )}
                      {order.customOrder.setType && (
                        <p className="text-card-foreground">
                          <span className="text-muted-foreground">Набір:</span>{" "}
                          {order.customOrder.setType}
                        </p>
                      )}
                      {order.customOrder.selectedItems.length > 0 && (
                        <div>
                          <span className="text-muted-foreground">Позиції:</span>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {order.customOrder.selectedItems.map((id) => (
                              <span key={id} className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                                {getItemName(id)}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {order.customOrder.wishes && (
                        <p className="text-card-foreground">
                          <span className="text-muted-foreground">Побажання:</span>{" "}
                          {order.customOrder.wishes}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Статус:</span>
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value as Order["status"])}
                      className="rounded-lg border border-input bg-card px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="new">Нове</option>
                      <option value="in-progress">В роботі</option>
                      <option value="completed">Завершене</option>
                    </select>
                  </div>

                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <label className="block text-sm text-muted-foreground mb-1">
                        <MessageSquare className="inline h-3.5 w-3.5 mr-1" />
                        Коментар менеджера
                      </label>
                      <input
                        value={expandedId === order.id ? (noteInput || order.managerNote) : ""}
                        onChange={(e) => setNoteInput(e.target.value)}
                        onFocus={() => setNoteInput(order.managerNote)}
                        placeholder="Додати коментар..."
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                      />
                    </div>
                    <button
                      onClick={() => addNote(order.id)}
                      className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      Зберегти
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
