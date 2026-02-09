"use client";

import { useState, useEffect } from "react";
import type { ConstructorItem } from "@/lib/types";
import { getConstructorItems, saveConstructorItems } from "@/lib/store";
import { Plus, Trash2, Eye, EyeOff } from "lucide-react";

type Category = "meat" | "cheese" | "fish" | "candy";

const categoryLabels: Record<Category, string> = {
  meat: "М'ясні вироби",
  cheese: "Сири",
  fish: "Рибні закуски",
  candy: "Солодощі",
};

export function AdminConstructor() {
  const [items, setItems] = useState<ConstructorItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category>("meat");
  const [newName, setNewName] = useState("");

  useEffect(() => {
    setItems(getConstructorItems());
  }, []);

  const save = (updated: ConstructorItem[]) => {
    setItems(updated);
    saveConstructorItems(updated);
  };

  const filteredItems = items.filter((i) => i.category === activeCategory);

  const addItem = () => {
    if (!newName.trim()) return;
    const newItem: ConstructorItem = {
      id: `${activeCategory[0]}${Date.now()}`,
      name: newName.trim(),
      category: activeCategory,
      visible: true,
    };
    save([...items, newItem]);
    setNewName("");
  };

  const toggleVisibility = (id: string) => {
    save(items.map((i) => (i.id === id ? { ...i, visible: !i.visible } : i)));
  };

  const deleteItem = (id: string) => {
    save(items.filter((i) => i.id !== id));
  };

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-foreground mb-6">
        Конструктор
      </h2>

      <div className="flex flex-wrap gap-2 mb-6">
        {(Object.keys(categoryLabels) as Category[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {categoryLabels[cat]}
            <span className="ml-1.5 opacity-70">
              ({items.filter((i) => i.category === cat).length})
            </span>
          </button>
        ))}
      </div>

      <div className="mb-4 flex gap-2">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          placeholder={`Додати до "${categoryLabels[activeCategory]}"...`}
          className="flex-1 rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
        <button
          onClick={addItem}
          disabled={!newName.trim()}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-1">
        {filteredItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-2.5">
            <span className={`text-sm ${item.visible ? "text-card-foreground" : "text-muted-foreground line-through"}`}>
              {item.name}
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => toggleVisibility(item.id)} className="rounded p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Видимість">
                {item.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </button>
              <button onClick={() => deleteItem(item.id)} className="rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label="Видалити">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
