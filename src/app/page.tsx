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
  // Brand first + global forex, funded account & live trading community positioning.
  title: {
    absolute: "MARKOS | Global Forex, Funded Accounts & Live Trading Desk",
  },
  description:
    "Global forex, major pairs & funded-account trading community (UK, USA, UAE/GCC, EU, AU, CA, SG & India): weekday Google Meet sessions, 0.5% risk math & mentor desk.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MARKOS | Global Forex, Funded Accounts & Live Trading Desk",
    description:
      "Process-first global forex & funded-account trading community across UAE/GCC, UK, USA, EU, Australia, Canada, Singapore & India: weekday Google Meet sessions & 0.5% risk rules.",
    url: "/",
    locale: "en_US",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Global Forex & Funded Account Trading Community" }]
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
