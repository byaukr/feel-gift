"use client";

import { useState, useEffect } from "react";
import type { Product } from "@/lib/types";
import { getProducts, saveProducts } from "@/lib/store";
import { Plus, Trash2, Eye, EyeOff, Pencil, X, Check } from "lucide-react";

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: "", price: "", description: "", image: "" });
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ name: "", price: "", description: "", image: "" });

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const save = (updated: Product[]) => {
    setProducts(updated);
    saveProducts(updated);
  };

  const toggleVisibility = (id: string) => {
    save(products.map((p) => (p.id === id ? { ...p, visible: !p.visible } : p)));
  };

  const deleteProduct = (id: string) => {
    save(products.filter((p) => p.id !== id));
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditForm({
      name: product.name,
      price: product.price?.toString() || "",
      description: product.description || "",
      image: product.image,
    });
  };

  const saveEdit = () => {
    if (!editingId) return;
    save(
      products.map((p) =>
        p.id === editingId
          ? {
              ...p,
              name: editForm.name,
              price: editForm.price ? Number(editForm.price) : null,
              description: editForm.description,
              image: editForm.image,
            }
          : p
      )
    );
    setEditingId(null);
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: addForm.name,
      price: addForm.price ? Number(addForm.price) : null,
      description: addForm.description,
      image: addForm.image || "/images/hero-bouquet.jpg",
      visible: true,
    };
    save([...products, newProduct]);
    setAddForm({ name: "", price: "", description: "", image: "" });
    setShowAdd(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-xl font-bold text-foreground">
          Готові вироби ({products.length})
        </h2>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Додати
        </button>
      </div>

      {showAdd && (
        <div className="mb-6 rounded-xl border border-border bg-card p-4 space-y-3">
          <input
            value={addForm.name}
            onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
            placeholder="Назва"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          <input
            value={addForm.price}
            onChange={(e) => setAddForm({ ...addForm, price: e.target.value })}
            placeholder="Ціна (грн) або залиште порожнім"
            type="number"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          <input
            value={addForm.description}
            onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
            placeholder="Опис"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          <input
            value={addForm.image}
            onChange={(e) => setAddForm({ ...addForm, image: e.target.value })}
            placeholder="URL зображення"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={addProduct}
              disabled={!addForm.name}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Зберегти
            </button>
            <button
              onClick={() => setShowAdd(false)}
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
            >
              Скасувати
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {products.map((product) => (
          <div key={product.id} className="rounded-xl border border-border bg-card p-4">
            {editingId === product.id ? (
              <div className="space-y-3">
                <input
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <input
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                  placeholder="Ціна або порожнє"
                  type="number"
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <input
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  placeholder="Опис"
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <div className="flex gap-2">
                  <button onClick={saveEdit} className="rounded-lg bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:bg-primary/90">
                    <Check className="h-4 w-4" />
                  </button>
                  <button onClick={() => setEditingId(null)} className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-foreground hover:bg-secondary">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <span className={`font-medium ${product.visible ? "text-card-foreground" : "text-muted-foreground line-through"}`}>
                    {product.name}
                  </span>
                  <span className="ml-3 text-sm font-bold text-primary">
                    {product.price ? `${product.price} грн` : "за запитом"}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => startEdit(product)} className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Редагувати">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => toggleVisibility(product.id)} className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Видимість">
                    {product.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button onClick={() => deleteProduct(product.id)} className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label="Видалити">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
