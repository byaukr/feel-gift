"use client";

import { Phone } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function TiktokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13v-3.5a6.37 6.37 0 0 0-.88-.07 6.26 6.26 0 0 0 0 12.51 6.27 6.27 0 0 0 6.27-6.27V9.25a8.26 8.26 0 0 0 3.83.96V6.69z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="font-serif text-3xl font-bold text-primary">
            Feel Gift
          </span>
          <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
            Їстівні букети, корзини та сумки ручної роботи. 
            Кожен подарунок створюється з любов'ю.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/feel_gift_ua"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-6 w-6" />
            </a>
            <a
              href="https://www.tiktok.com/@yulichka_hajdaj"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="TikTok"
            >
              <TiktokIcon className="h-6 w-6" />
            </a>
            <a
              href="tel:+380931527820"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Зателефонувати"
            >
              <Phone className="h-6 w-6" />
            </a>
          </div>
          <a
            href="tel:+380931527820"
            className="text-lg font-semibold text-primary hover:text-accent transition-colors"
          >
            +380 (93) 152 78 20
          </a>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
          <p>Feel Gift &copy; {new Date().getFullYear()}. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}
