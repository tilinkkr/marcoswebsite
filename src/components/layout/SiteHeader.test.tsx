import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/services",
}));

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { src, alt, className, width, height } = props;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={String(src ?? "")}
        alt={String(alt ?? "")}
        className={className ? String(className) : undefined}
        width={typeof width === "number" ? width : undefined}
        height={typeof height === "number" ? height : undefined}
      />
    );
  },
}));

import { SiteHeader } from "./SiteHeader";

afterEach(() => {
  cleanup();
  document.body.style.overflow = "";
});

describe("SiteHeader mobile navigation", () => {
  it("renders an always-visible mobile quick-links navbar strip with active highlight", () => {
    render(<SiteHeader />);
    const strip = screen.getByRole("navigation", { name: "Mobile quick links" });
    expect(strip).toBeTruthy();

    const servicesLink = strip.querySelector('a[href="/services"]');
    expect(servicesLink?.getAttribute("data-active")).toBe("true");
    expect(strip.querySelector('a[href="/funded-account-guide"]')).toBeTruthy();
    expect(strip.querySelector('a[href="/insights"]')).toBeTruthy();
    expect(strip.querySelector('a[href="/trading-education"]')).toBeTruthy();
  });

  it("portals the mobile drawer directly to document.body outside header so backdrop-filter never clips it", () => {
    const { container } = render(<SiteHeader />);
    const header = container.querySelector("header");
    expect(header).toBeTruthy();

    const menuBtn = screen.getByRole("button", { name: "Open menu" });
    expect(menuBtn.textContent).toContain("MENU");
    expect(document.getElementById("mobile-menu")).toBeNull();

    fireEvent.click(menuBtn);

    const drawer = document.getElementById("mobile-menu");
    expect(drawer).toBeTruthy();
    expect(drawer?.parentElement).toBe(document.body);
    expect(header?.contains(drawer)).toBe(false);
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.getElementById("mobile-menu")).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });
});
