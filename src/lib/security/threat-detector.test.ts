import { describe, expect, it } from "vitest";

import {
  detectThreatInText,
  detectThreatInUrl,
  maskIpAddress,
} from "./threat-detector";

describe("threat-detector", () => {
  it("detects SQL injection probes in URLs and payloads", () => {
    const urlHit = detectThreatInUrl(
      "/insights",
      "?q=funded' OR '1'='1' UNION SELECT password FROM users--",
    );
    expect(urlHit?.category).toBe("sqli");
    expect(urlHit?.severity).toBe("critical");

    const textHit = detectThreatInText("admin'; DROP TABLE blog_posts; --");
    expect(textHit?.category).toBe("sqli");
    expect(textHit?.severity).toBe("critical");
  });

  it("detects XSS, path traversal, scanner probes, command injection, and SSRF", () => {
    expect(
      detectThreatInUrl("/insights", "?q=%3Cscript%3Ealert(1)%3C/script%3E")
        ?.category,
    ).toBe("xss");
    expect(
      detectThreatInUrl("/../../etc/passwd", "")?.category,
    ).toBe("path_traversal");
    expect(detectThreatInUrl("/.env.production", "")?.category).toBe(
      "path_traversal",
    );
    expect(detectThreatInUrl("/.env.bak", "")?.signature).toBe(
      "probe:env-or-git",
    );
    expect(detectThreatInUrl("/.git/config", "")?.signature).toBe(
      "probe:env-or-git",
    );
    expect(detectThreatInUrl("/.svn/entries", "")?.signature).toBe(
      "probe:env-or-git",
    );
    expect(detectThreatInUrl("/backup.sql", "")?.signature).toBe(
      "probe:env-or-git",
    );
    expect(detectThreatInUrl("/wp-login.php", "")?.category).toBe(
      "path_traversal",
    );
    expect(
      detectThreatInText("hello; cat /etc/passwd")?.category,
    ).toBe("path_traversal");
    expect(
      detectThreatInText("test $(whoami)")?.category,
    ).toBe("command_injection");
    expect(
      detectThreatInUrl("/api/desk/pulse", "?u=http://169.254.169.254/latest")
        ?.category,
    ).toBe("ssrf_probe");
  });

  it("produces zero false positives on legitimate MARKOS SEO routes and queries", () => {
    const legitimate: Array<[string, string]> = [
      ["/", ""],
      ["/insights", "?q=best+funded+account+india+2026"],
      [
        "/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027",
        "",
      ],
      [
        "/insights/forex-basics-spread-bid-ask-100-gold-leverage-psychology-india-gcc-2027",
        "?utm_source=google&utm_medium=organic",
      ],
      ["/gcc/uae", ""],
      ["/india/bangalore", ""],
      ["/kerala", ""],
      ["/funded-account-guide", ""],
      ["/sitemap.xml", ""],
      ["/robots.txt", ""],
      ["/.well-known/search", "?q=funded+account"],
    ];

    for (const [pathname, search] of legitimate) {
      expect(detectThreatInUrl(pathname, search)).toBeNull();
    }
  });

  it("masks IPv4 and IPv6 addresses cleanly", () => {
    expect(maskIpAddress("203.0.113.42")).toBe("203.0.113.xxx");
    expect(maskIpAddress("2001:db8:85a3::8a2e:370:7334")).toBe(
      "2001:db8:85a3:xxxx",
    );
    expect(maskIpAddress("unknown")).toBe("unknown");
  });
});
