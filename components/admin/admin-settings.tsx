"use client";

import { useState, useEffect } from "react";
import type { SiteSettings } from "@/lib/types";
import { getSettings, saveSettings } from "@/lib/store";
import { Save } from "lucide-react";

export function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings>(getSettings());
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  const handleSave = () => {
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const update = (key: keyof SiteSettings, value: string | boolean | number) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-foreground mb-6">
        Налаштування
      </h2>

      <div className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="font-semibold text-card-foreground">Контент сайту</h3>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Назва бренду</label>
            <input
              value={settings.logoText}
              onChange={(e) => update("logoText", e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Заголовок Hero</label>
            <input
              value={settings.heroTitle}
              onChange={(e) => update("heroTitle", e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Підзаголовок Hero</label>
            <input
              value={settings.heroSubtitle}
              onChange={(e) => update("heroSubtitle", e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="font-semibold text-card-foreground">Контакти</h3>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Телефон</label>
            <input
              value={settings.contactPhone}
              onChange={(e) => update("contactPhone", e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Instagram URL</label>
            <input
              value={settings.contactInstagram}
              onChange={(e) => update("contactInstagram", e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">TikTok URL</label>
            <input
              value={settings.contactTiktok}
              onChange={(e) => update("contactTiktok", e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="font-semibold text-card-foreground">Конструктор</h3>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Максимум позицій для вибору</label>
            <input
              type="number"
              value={settings.maxSelections}
              onChange={(e) => update("maxSelections", Number(e.target.value))}
              min={1}
              max={20}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h3 className="font-semibold text-card-foreground">Сповіщення</h3>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Email сповіщення</label>
            <button
              onClick={() => update("emailEnabled", !settings.emailEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.emailEnabled ? "bg-primary" : "bg-muted"
              }`}
              role="switch"
              aria-checked={settings.emailEnabled}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-card transition-transform ${
                  settings.emailEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
          {settings.emailEnabled && (
            <input
              value={settings.notificationEmail}
              onChange={(e) => update("notificationEmail", e.target.value)}
              placeholder="email@example.com"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          )}

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Telegram сповіщення</label>
            <button
              onClick={() => update("telegramEnabled", !settings.telegramEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.telegramEnabled ? "bg-primary" : "bg-muted"
              }`}
              role="switch"
              aria-checked={settings.telegramEnabled}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-card transition-transform ${
                  settings.telegramEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
          {settings.telegramEnabled && (
            <input
              value={settings.notificationTelegram}
              onChange={(e) => update("notificationTelegram", e.target.value)}
              placeholder="Chat ID"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          )}
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Save className="h-4 w-4" />
          {saved ? "Збережено!" : "Зберегти налаштування"}
        </button>
      </div>
    </div>
  );
}
