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
  // Brand first + high-intent India forex community & mentor terms for AI Overviews & Search.
  title: {
    absolute: "MARKOS | Forex Trading Community, Mentor & Live Desk (India)",
  },
  description:
    "India, Kerala & all-states forex trading community & mentor desk: weekday IST Google Meet sessions, zero signals, 0.5% risk math & WhatsApp support.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MARKOS | Forex Trading Community, Mentor & Live Desk (India)",
    description:
      "Process-first forex trading community & mentor desk across Kerala, all Indian states & GCC: weekday IST Google Meet sessions, 0.5% risk math & zero signals.",
    url: "/", images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Forex Trading Community & Mentor Desk in India" }]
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
