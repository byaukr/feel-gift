"use client";

import { useEffect, useState } from "react";

interface LogoIntroProps {
  onComplete: () => void;
}

export function LogoIntro({ onComplete }: LogoIntroProps) {
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase("out"), 1800);
    const timer2 = setTimeout(() => onComplete(), 2400);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background ${
        phase === "out" ? "animate-logo-out" : ""
      }`}
    >
      <div className={`text-center ${phase === "in" ? "animate-logo-in" : ""}`}>
        <h1 className="font-serif text-5xl font-bold tracking-tight text-primary md:text-7xl">
          Feel Gift
        </h1>
        <div className="mt-3 h-0.5 w-16 mx-auto bg-accent" />
        <p className="mt-3 text-sm tracking-widest text-muted-foreground uppercase">
          handmade with love
        </p>
      </div>
    </div>
  );
}
