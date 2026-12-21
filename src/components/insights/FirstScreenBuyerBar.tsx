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
  const waHref = getWhatsAppUrl(
    `Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ PRE-FUNDED 12 MODULES] Confirmed: I am funding my own $10K+ evaluation or structured course (no free accounts/signals). Send the Free 12-Module Pre-Funded Course & broker check. [Ref: ${slug.slice(0, 32)}]`,
  );

  return (
    <>
      <WhatsAppLink
        className={calcClassName}
        href={waHref}
        placement="article-first-10s-bar"
        intentTag="first-10s-12-modules-qual"
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon size={14} aria-hidden />
        <span>12 Free Pre-Funded Modules ($10K+ Prep)</span>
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
        <span>Select $10K-$100K / Course Tier</span>
      </button>
    </>
  );
}
