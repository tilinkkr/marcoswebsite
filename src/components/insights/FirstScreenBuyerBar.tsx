"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type FirstScreenBuyerBarProps = {
  slug: string;
  calcClassName: string;
  courseClassName: string;
};

/**
 * First-10-seconds SSR-safe inline conversion bar placed above article body.
 * - Zero CLS (normal document flow), zero LCP hijack (text + tiny SVG only).
 * - Immediately qualifies $10K-$100K funded buyers & course learners before the 15s bounce cliff.
 */
export function FirstScreenBuyerBar({
  slug,
  calcClassName,
  courseClassName,
}: FirstScreenBuyerBarProps) {
  if (slug === "free-funded-accounts-india") {
    return null;
  }

  const waHref = getWhatsAppUrl(
    `Hi MARKOS, I am reading your guide and planning to choose a funded account or structured course soon. Can you send the 12 Free Starter Modules and help me check the rules? [Ref: ${slug.slice(0, 32)}]`,
  );

  return (
    <>
      <WhatsAppLink
        className={calcClassName}
        href={waHref}
        placement="article-first-10s-bar"
        intentTag="first-10s-12-modules-human-v2"
        captionVariant="human-warm-v2"
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon size={14} aria-hidden />
        <span>Get 12 Free Starter Modules on WhatsApp</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </WhatsAppLink>
      <button
        type="button"
        className={courseClassName}
        onClick={() => {
          window.dispatchEvent(new Event("markos:open-context-big-card"));
        }}
      >
        <Sparkles size={13} aria-hidden="true" />
        <span>Pick Your Funded Account (60s)</span>
      </button>
    </>
  );
}
