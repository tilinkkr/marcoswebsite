import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CapitalMotion } from "@/components/sections/CapitalMotion";
import { DailyScreenShare } from "@/components/sections/DailyScreenShare";
import { FinalConversion } from "@/components/sections/FinalConversion";
import { HomeAeoHub } from "@/components/sections/HomeAeoHub";
import { IndicatorsPreview } from "@/components/sections/IndicatorsPreview";
import { JoinPreview } from "@/components/sections/JoinPreview";
import { MarcosMethod } from "@/components/sections/MarcosMethod";
import { Membership } from "@/components/sections/Membership";
import { ModernTrader } from "@/components/sections/ModernTrader";
import { VisionReveal } from "@/components/sections/VisionReveal";

export const metadata: Metadata = {
  // Brand first + exact beginner-to-buyer search intent: real cost ($29+), rules & live forex desk.
  title: {
    absolute: "MARKOS | Funded Accounts ($29+), Real Rules & Live FX Desk",
  },
  description:
    "Start trading cleanly in 2026: compare $5K-$100K funded account costs ($29+), static rules, beginner forex guides, 12 free modules & live weekday desk.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MARKOS | Funded Accounts ($29+), Real Rules & Live FX Desk",
    description:
      "Start trading cleanly in 2026: compare $5K-$100K funded account costs ($29+), static rules, beginner forex guides, 12 free modules & live weekday desk.",
    url: "/",
    locale: "en_US",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Funded Accounts, Rules and Live Forex Trading Desk" }]
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <VisionReveal />
        <DailyScreenShare />
        <MarcosMethod />
        <CapitalMotion />
        <Membership />
        <HomeAeoHub />
        <ModernTrader />
        <JoinPreview />
        <IndicatorsPreview />
        <FinalConversion />
      </main>
      <SiteFooter />
    </>
  );
}
