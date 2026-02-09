"use client";

import { useState, useCallback, useRef } from "react";
import { LogoIntro } from "@/components/logo-intro";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { OrderBuilder } from "@/components/order/order-builder";
import { Footer } from "@/components/footer";

export default function Page() {
  const [showIntro, setShowIntro] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const orderRef = useRef<HTMLDivElement>(null);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setShowContent(true);
  }, []);

  const scrollToOrder = () => {
    orderRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (showIntro) {
    return <LogoIntro onComplete={handleIntroComplete} />;
  }

  return (
    <div className={showContent ? "animate-content-in" : "opacity-0"}>
      <Header />
      <main>
        <HeroSection onStartOrder={scrollToOrder} />
        <div ref={orderRef}>
          <OrderBuilder />
        </div>
      </main>
      <Footer />
    </div>
  );
}
