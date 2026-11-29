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
  // Brand first: "markos" + "funded account" are our highest-traction queries.
  title: {
    absolute: "MARKOS | Funded Account & Live Google Meet Trading Desk",
  },
  description:
    "India, Kerala & GCC funded-account trading community: daily Google Meet live streams, prop-firm rule audits, XAUUSD risk discipline & WhatsApp support.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MARKOS | Funded Account & Live Google Meet Trading Desk",
    description:
      "Daily live Google Meet trading desk for funded accounts, prop-firm rule breakdowns, XAUUSD context & honest trade reviews across India & GCC.",
    url: "/", images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Funded Account & Trading Community" }]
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
