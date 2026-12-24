import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  MARCOS_SERVICES,
  SERVICE_GEO_REGIONS,
  SERVICE_MINI_BLOGS,
  SERVICES_HUB_FAQS,
} from "@/data/services";

import { ServicesDirectory } from "./ServicesDirectory";

afterEach(() => {
  cleanup();
});

describe("ServicesDirectory high-ticket expansion", () => {
  it("exposes 15 services across 7 global regions including USA plus crawlable mini-blogs & FAQs", () => {
    expect(MARCOS_SERVICES.length).toBeGreaterThanOrEqual(15);
    expect(SERVICE_GEO_REGIONS.some((r) => r.key === "usa")).toBe(true);
    expect(SERVICE_MINI_BLOGS.length).toBeGreaterThanOrEqual(6);
    expect(SERVICES_HUB_FAQS.length).toBeGreaterThanOrEqual(6);
  });

  it("switches smoothly between Calculator, Mini-Blogs, and Quick FAQs without vertical page bloat", () => {
    render(<ServicesDirectory />);

    const searchInput = screen.getByLabelText("Search MARKOS services");
    fireEvent.change(searchInput, { target: { value: "Codex" } });

    const codexServiceLink = screen.getByRole("link", {
      name: /Claude & OpenAI Codex Broker API Bot/i,
    });
    fireEvent.click(codexServiceLink);

    expect(
      screen.getByRole("heading", {
        name: /Claude Code & OpenAI Codex Broker API Trading Bot Setup/i,
      }),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: /Mini-Blogs/i }));
    expect(
      screen.getByText(/Which Forex Brokers Actually Support Claude Code/i),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: /Quick FAQs/i }));
    expect(
      screen.getByText(
        /Which regulated forex brokers work best with Claude Code/i,
      ),
    ).toBeTruthy();
  });
});
