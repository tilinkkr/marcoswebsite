"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode, Ref } from "react";
import { recordDeskHandoff } from "@/lib/desk-handoff";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  placement: string;
  intentTag?: string;
  captionVariant?: string;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
};

export function WhatsAppLink({
  href,
  placement,
  intentTag,
  captionVariant,
  children,
  onClick,
  ...props
}: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    recordDeskHandoff({
      placement,
      intentTag: intentTag ?? null,
      captionVariant: captionVariant ?? null,
    });
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
