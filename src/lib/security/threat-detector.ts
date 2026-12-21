export type SecuritySeverity = "critical" | "high" | "medium" | "low";

export type SecurityCategory =
  | "sqli"
  | "xss"
  | "path_traversal"
  | "command_injection"
  | "ssrf_probe"
  | "brute_force"
  | "origin_violation"
  | "rate_limit_abuse"
  | "blocked_ip_attempt"
  | "auth_anomaly"
  | "admin_action";

export type ThreatMatch = {
  category:
    | "sqli"
    | "xss"
    | "path_traversal"
    | "command_injection"
    | "ssrf_probe";
  severity: SecuritySeverity;
  signature: string;
  snippet: string;
};

type SignatureRule = {
  category: ThreatMatch["category"];
  severity: SecuritySeverity;
  signature: string;
  pattern: RegExp;
};

// Bounded, linear-time regex signatures (no nested quantifiers / zero ReDoS risk).
const URL_AND_PAYLOAD_RULES: readonly SignatureRule[] = [
  {
    category: "sqli",
    severity: "critical",
    signature: "sqli:union-select",
    pattern: /\bunion\s+(?:all\s+)?select\b/i,
  },
  {
    category: "sqli",
    severity: "critical",
    signature: "sqli:boolean-tautology",
    pattern: /(?:'|%27)\s*(?:or|and)\s*(?:'1'='1'|1\s*=\s*1|true\b)/i,
  },
  {
    category: "sqli",
    severity: "critical",
    signature: "sqli:time-based-blind",
    pattern: /\b(?:pg_sleep|sleep|benchmark|waitfor\s+delay)\s*\(/i,
  },
  {
    category: "sqli",
    severity: "critical",
    signature: "sqli:destructive-ddl",
    pattern: /;\s*(?:drop|truncate|alter|delete\s+from|insert\s+into)\s+[a-z_]/i,
  },
  {
    category: "sqli",
    severity: "high",
    signature: "sqli:schema-probe",
    pattern: /\b(?:information_schema|pg_catalog|sysobjects|xp_cmdshell)\b/i,
  },
  {
    category: "xss",
    severity: "high",
    signature: "xss:script-tag",
    pattern: /<\s*\/?\s*script\b/i,
  },
  {
    category: "xss",
    severity: "high",
    signature: "xss:javascript-uri",
    pattern: /\b(?:javascript|vbscript)\s*:/i,
  },
  {
    category: "xss",
    severity: "high",
    signature: "xss:event-handler",
    pattern: /\bon(?:error|load|mouseover|focus|click)\s*=\s*['"`]?[a-z0-9_(]/i,
  },
  {
    category: "xss",
    severity: "high",
    signature: "xss:dom-exfil",
    pattern: /\b(?:document\.cookie|window\.location|eval\s*\(|String\.fromCharCode)/i,
  },
  {
    category: "path_traversal",
    severity: "critical",
    signature: "traversal:dotdot-slash",
    pattern: /(?:\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e\/|\.\.%2f|%252e%252e)/i,
  },
  {
    category: "path_traversal",
    severity: "critical",
    signature: "traversal:system-file",
    pattern: /(?:\/etc\/passwd|\/etc\/shadow|\/proc\/self\/environ|win\.ini)/i,
  },
  {
    category: "command_injection",
    severity: "critical",
    signature: "rce:shell-chain",
    pattern: /(?:;\s*(?:cat|curl|wget|bash|sh|nc|whoami|id)\s+|\$\((?:whoami|id|cat|curl|wget)|\/bin\/(?:ba)?sh\b|cmd\.exe|powershell\s+-enc)/i,
  },
  {
    category: "ssrf_probe",
    severity: "critical",
    signature: "ssrf:cloud-metadata",
    pattern: /(?:169\.254\.169\.254|metadata\.google\.internal|100\.100\.100\.200)/i,
  },
];

// High-confidence exploit scanner paths that never belong to MARKOS SEO routes.
const SCANNER_PATH_RULES: readonly SignatureRule[] = [
  {
    category: "path_traversal",
    severity: "high",
    signature: "probe:env-or-git",
    pattern:
      /^\/(?:\.env(?:\.[a-z0-9_-]+)?(?:\/|$)|\.(?:git|svn|hg|aws|ssh|vscode|idea)(?:\/|$)|\.(?:ds_store|dockerenv|htaccess|htpasswd)$|(?:docker-compose\.ya?ml|backup\.sql|dump\.sql|config\.(?:php|ya?ml))$)/i,
  },
  {
    category: "path_traversal",
    severity: "medium",
    signature: "probe:cms-scanner",
    pattern: /^\/(?:wp-admin|wp-login\.php|wp-config\.php|xmlrpc\.php|phpmyadmin|pma|cgi-bin|vendor\/phpunit|actuator\/env|phpinfo\.php)(?:\/|$)/i,
  },
];

function safeDecode(input: string): string {
  const bounded = input.slice(0, 2_000);
  try {
    return decodeURIComponent(bounded);
  } catch {
    return bounded;
  }
}

export function sanitizeSnippet(raw: string, maxLen = 220): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function detectThreatInUrl(
  pathname: string,
  search: string,
): ThreatMatch | null {
  const rawPath = pathname.slice(0, 1_000);
  for (const rule of SCANNER_PATH_RULES) {
    if (rule.pattern.test(rawPath)) {
      return {
        category: rule.category,
        severity: rule.severity,
        signature: rule.signature,
        snippet: sanitizeSnippet(`${rawPath}${search}`),
      };
    }
  }

  const combinedRaw = `${rawPath}${search.slice(0, 1_500)}`;
  const combinedDecoded = `${safeDecode(rawPath)}${safeDecode(search)}`;

  for (const rule of URL_AND_PAYLOAD_RULES) {
    if (rule.pattern.test(combinedRaw) || rule.pattern.test(combinedDecoded)) {
      return {
        category: rule.category,
        severity: rule.severity,
        signature: rule.signature,
        snippet: sanitizeSnippet(combinedDecoded),
      };
    }
  }

  return null;
}

export function detectThreatInText(input: string): ThreatMatch | null {
  const sample = input.slice(0, 8_000);
  if (!sample) return null;

  for (const rule of URL_AND_PAYLOAD_RULES) {
    const match = rule.pattern.exec(sample);
    if (match) {
      const start = Math.max(0, match.index - 40);
      const excerpt = sample.slice(start, start + 180);
      return {
        category: rule.category,
        severity: rule.severity,
        signature: rule.signature,
        snippet: sanitizeSnippet(excerpt),
      };
    }
  }

  return null;
}

export function maskIpAddress(ip: string): string {
  const clean = ip.trim();
  if (!clean || clean === "unknown") return "unknown";
  if (clean.includes(":")) {
    const parts = clean.split(":").filter(Boolean);
    return `${parts.slice(0, 3).join(":")}:xxxx`;
  }
  const octets = clean.split(".");
  if (octets.length === 4) {
    return `${octets[0]}.${octets[1]}.${octets[2]}.xxx`;
  }
  return clean.slice(0, 16);
}
