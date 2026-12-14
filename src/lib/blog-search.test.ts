import { describe, expect, it } from "vitest";

import {
  classifyBlogTopics,
  countPostsByTopic,
  filterAndSortBlogs,
  splitHighlightSegments,
  type SearchableBlogItem,
} from "./blog-search";

const SAMPLE_POSTS: SearchableBlogItem[] = [
  {
    id: "1",
    slug: "how-to-trade-xauusd-for-beginners",
    title: "How to Trade XAUUSD (Gold) for Beginners in India (2026)",
    excerpt: "0.01 lot math, SEBI MCX Gold vs offshore prop firms & IST sessions.",
    category: "XAUUSD GOLD",
    tags: ["XAUUSD", "Gold India", "MCX"],
    authorName: "Rahul Raja",
    readingTime: 9,
    updatedAt: "2026-12-10T08:00:00.000Z",
    heroImage: "/images/insights/how-to-trade-xauusd-india-legally-2026.jpg",
    featured: false,
    rankIndex: 0,
  },
  {
    id: "2",
    slug: "prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
    title: "Prop Firm Payout Tax in India (2026): ITR-3, e-FIRA & ₹12L Rebate",
    excerpt: "Riseworks inward wire, RBI purpose codes P0802/P0807 & GST LUT.",
    category: "INDIA TAX & COMPLIANCE",
    tags: ["Prop Firm Tax India", "ITR-3", "Riseworks"],
    authorName: "Linu Babu",
    readingTime: 12,
    updatedAt: "2026-12-10T08:00:00.000Z",
    heroImage: "/images/insights/prop-firm-payout-tax-india-itr-riseworks-2026.jpg",
    featured: false,
    rankIndex: 1,
  },
  {
    id: "3",
    slug: "how-to-pass-100k-funded-account-coaching-kerala-india-2026",
    title: "Why 93% Fail Funded Accounts (2026): $10K-$100K Coaching & Kerala Desk",
    excerpt: "Phase 2 failure recovery, Kochi/Calicut coaching & GCC evening desk.",
    category: "FUNDED PASSING COACHING",
    tags: ["Pass Funded Account", "100K Coaching", "Kerala"],
    authorName: "Rahul Raja",
    readingTime: 15,
    updatedAt: "2026-12-14T09:30:00.000Z",
    heroImage:
      "/images/insights/how-to-pass-100k-funded-account-coaching-kerala-india-2026.jpg",
    featured: true,
    rankIndex: 2,
  },
  {
    id: "4",
    slug: "nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide",
    title: "Nasdaq 23/5 Trading Hours (Dec 6): IST, UAE & MNQ Guide",
    excerpt: "Exact winter and summer timings for India, Dubai and CME MNQ futures.",
    category: "NASDAQ 23/5",
    tags: ["Nasdaq 23/5", "MNQ Futures", "UAE"],
    authorName: "Linu Babu",
    readingTime: 8,
    updatedAt: "2026-12-07T08:00:00.000Z",
    heroImage: null,
    featured: false,
    rankIndex: 3,
  },
];

describe("blog-search engine", () => {
  it("matches exact queries and trading synonyms accurately", () => {
    const goldHits = filterAndSortBlogs(SAMPLE_POSTS, {
      query: "gold",
      topic: "all",
      sort: "recommended",
    });
    expect(goldHits[0]?.slug).toBe("how-to-trade-xauusd-for-beginners");

    const taxHits = filterAndSortBlogs(SAMPLE_POSTS, {
      query: "firc",
      topic: "all",
      sort: "recommended",
    });
    expect(taxHits[0]?.slug).toBe(
      "prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
    );

    const keralaHits = filterAndSortBlogs(SAMPLE_POSTS, {
      query: "malayalam 100k",
      topic: "all",
      sort: "recommended",
    });
    expect(keralaHits[0]?.slug).toBe(
      "how-to-pass-100k-funded-account-coaching-kerala-india-2026",
    );
  });

  it("classifies topics and computes counts accurately", () => {
    expect(classifyBlogTopics(SAMPLE_POSTS[0])).toContain("forex-gold");
    expect(classifyBlogTopics(SAMPLE_POSTS[1])).toContain("india-tax");
    expect(classifyBlogTopics(SAMPLE_POSTS[2])).toContain("kerala-gcc");
    expect(classifyBlogTopics(SAMPLE_POSTS[3])).toContain("nasdaq");

    const counts = countPostsByTopic(SAMPLE_POSTS);
    expect(counts.all).toBe(4);
    expect(counts.nasdaq).toBe(1);
    expect(counts["kerala-gcc"]).toBeGreaterThanOrEqual(2);
  });

  it("sorts cleanly by recommended, newest, and quick read when browsing", () => {
    const newest = filterAndSortBlogs(SAMPLE_POSTS, {
      query: "",
      topic: "all",
      sort: "newest",
    });
    expect(newest[0]?.slug).toBe(
      "how-to-pass-100k-funded-account-coaching-kerala-india-2026",
    );

    const quick = filterAndSortBlogs(SAMPLE_POSTS, {
      query: "",
      topic: "all",
      sort: "quick",
    });
    expect(quick[0]?.readingTime).toBe(8);
  });

  it("safely splits highlighted query segments without HTML injection", () => {
    const segments = splitHighlightSegments(
      "How to Trade XAUUSD (Gold) in India",
      "xauusd india",
    );
    const highlighted = segments
      .filter((s) => s.highlighted)
      .map((s) => s.text.toLowerCase());
    expect(highlighted).toEqual(["xauusd", "india"]);
  });
});
