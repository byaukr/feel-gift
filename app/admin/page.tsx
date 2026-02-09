"use client";

import { useState, useEffect } from "react";
import { isAdminLoggedIn, adminLogout } from "@/lib/store";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminOrders } from "@/components/admin/admin-orders";
import { AdminProducts } from "@/components/admin/admin-products";
import { AdminConstructor } from "@/components/admin/admin-constructor";
import { AdminSettings } from "@/components/admin/admin-settings";
import { ShoppingBag, Package, Wrench, Settings, LogOut, Home } from "lucide-react";
import Link from "next/link";

type Tab = "orders" | "products" | "constructor" | "settings";

const tabs: { id: Tab; label: string; icon: typeof ShoppingBag }[] = [
  { id: "orders", label: "Замовлення", icon: ShoppingBag },
  { id: "products", label: "Вироби", icon: Package },
  { id: "constructor", label: "Конструктор", icon: Wrench },
  { id: "settings", label: "Налаштування", icon: Settings },
];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setIsLoggedIn(isAdminLoggedIn());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!isLoggedIn) {
    return <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-serif text-xl font-bold text-primary">
              Feel Gift
            </Link>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
              Адмін
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Сайт</span>
            </Link>
            <button
              onClick={() => {
                adminLogout();
                setIsLoggedIn(false);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Вийти</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <nav className="flex gap-1 overflow-x-auto pb-4 mb-6" role="tablist">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground border border-border hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {activeTab === "orders" && <AdminOrders />}
        {activeTab === "products" && <AdminProducts />}
        {activeTab === "constructor" && <AdminConstructor />}
        {activeTab === "settings" && <AdminSettings />}
      </div>
    </div>
  );
}
