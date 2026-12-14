import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { writeAuditEvent } from "@/lib/audit";
import { getAdminForUser } from "@/lib/auth/admin";
import { recordSecurityEvent } from "@/lib/security/ops";
import { checkRateLimit } from "@/lib/security/redis";
import { readJsonWithLimit } from "@/lib/security/request";
import { guardPublicMutation } from "@/lib/security/route-guards";
import { detectThreatInText } from "@/lib/security/threat-detector";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const ALLOWED_ADMIN_USERNAMES = [
  "admin1",
  "admin2",
  "admin3",
  "tilinbijoy",
] as const;

type AdminUsername = (typeof ALLOWED_ADMIN_USERNAMES)[number];

const credentialsSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.enum(ALLOWED_ADMIN_USERNAMES)),
  password: z.string().min(6).max(128),
});

function loginEmail(username: AdminUsername) {
  const domain = process.env.MARCOS_ADMIN_LOGIN_DOMAIN ?? "admin.markos.in";
  return `${username}@${domain}`;
}

export async function POST(request: NextRequest) {
  const blocked = await guardPublicMutation(request, {
    key: "admin-login",
    maxBytes: 2_048,
    requests: 5,
  });
  if (blocked) return blocked;

  const read = await readJsonWithLimit(request, 2_048);
  if (!read.ok) {
    return NextResponse.json(
      { error: read.tooLarge ? "Request is too large" : "Invalid credentials" },
      {
        status: read.tooLarge ? 413 : 401,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  // Detect SQLi / XSS / command-injection payloads targeted at the admin login form.
  const threat = detectThreatInText(read.rawText);
  if (threat) {
    void recordSecurityEvent(request, {
      severity: "critical",
      category: threat.category,
      signature: `admin-login:${threat.signature}`,
      payloadSnippet: threat.snippet,
      blocked: true,
    });
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const body = credentialsSchema.safeParse(read.data);
  if (!body.success) {
    const rawUser =
      typeof (read.data as { username?: unknown } | null)?.username === "string"
        ? String((read.data as { username?: string }).username).slice(0, 64)
        : "unknown";
    void recordSecurityEvent(request, {
      severity: "medium",
      category: "auth_anomaly",
      signature: "admin-login:unknown-username",
      payloadSnippet: `username=${rawUser}`,
      blocked: true,
    });
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Secondary per-username rate limit to block distributed rotating-IP brute force.
  const userRate = await checkRateLimit(
    `admin-login:user:${body.data.username}`,
    8,
    "15 m",
  );
  if (!userRate.success) {
    void recordSecurityEvent(request, {
      severity: "critical",
      category: "brute_force",
      signature: `admin-login:distributed-lockout:${body.data.username}`,
      blocked: true,
      metadata: { username: body.data.username },
    });
    return NextResponse.json(
      { error: "Too many attempts. Wait a few minutes, then try again." },
      { status: 429, headers: { "Cache-Control": "no-store" } },
    );
  }

  const client = await createSupabaseServerClient();
  if (!client) {
    return NextResponse.json(
      { error: "Authentication is unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const { data, error } = await client.auth.signInWithPassword({
    email: loginEmail(body.data.username),
    password: body.data.password,
  });
  if (error) {
    void recordSecurityEvent(request, {
      severity: "high",
      category: "brute_force",
      signature: `admin-login:bad-password:${body.data.username}`,
      blocked: true,
      metadata: { username: body.data.username },
    });
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Authorize the identity returned by Supabase directly.
  const admin = data.user ? await getAdminForUser(data.user) : null;
  if (!admin) {
    await client.auth.signOut();
    void recordSecurityEvent(request, {
      severity: "critical",
      category: "auth_anomaly",
      signature: `admin-login:unauthorized-identity:${body.data.username}`,
      blocked: true,
    });
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  await writeAuditEvent(request, admin, {
    action: "admin_login",
    entityType: "admin_users",
    entityId: admin.userId,
    metadata: { username: body.data.username },
  });

  return NextResponse.json(
    { authenticated: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
