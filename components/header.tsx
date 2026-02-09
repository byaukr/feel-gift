"use client";

import Link from "next/link";
import { Phone } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold text-primary">
            Feel Gift
          </span>
        </Link>
        <a
          href="tel:+380931527820"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Зателефонувати</span>
        </a>
      </div>
    </header>
  );
}
