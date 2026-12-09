import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  DEFAULT_SESSION_TTL_SECONDS,
  REMEMBER_SESSION_TTL_SECONDS,
  signSessionToken,
  verifySessionToken,
} from "./session";
import { readAdmins, writeAdmins } from "./store";

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!password || !storedHash || !storedHash.includes(":")) return false;
  const [salt, expectedHex] = storedHash.split(":");
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function getEnvAdminAccount() {
  const username = (process.env.ADMIN_USERNAME || process.env.ADMIN_EMAIL || "").trim();
  const passwordHash = (process.env.ADMIN_PASSWORD_HASH || "").trim();
  const plainPassword = process.env.ADMIN_PASSWORD || "";

  if (!username || (!passwordHash && !plainPassword)) {
    return null;
  }

  return {
    id: "env-admin",
    username: username.toLowerCase(),
    email: process.env.ADMIN_EMAIL || username,
    name: process.env.ADMIN_NAME || "BGIEM Administrator",
    role: "Super Admin",
    source: "env",
    passwordHash,
    plainPassword,
    active: true,
  };
}

export function needsInitialSetup() {
  const admins = readAdmins();
  const envAdmin = getEnvAdminAccount();
  return admins.length === 0 && !envAdmin;
}

export function authenticateCredentials(identifier, password) {
  const normalized = String(identifier || "").trim().toLowerCase();
  if (!normalized || !password) return null;

  // 1. Check persisted admin accounts first
  const admins = readAdmins();
  const matched = admins.find(
    (a) =>
      a.active !== false &&
      (a.username?.toLowerCase() === normalized ||
        a.email?.toLowerCase() === normalized)
  );

  if (matched) {
    if (!verifyPassword(password, matched.passwordHash)) {
      return null;
    }
    matched.lastLoginAt = new Date().toISOString();
    try {
      writeAdmins(admins);
    } catch {
      // Non-fatal on read-only serverless environments
    }
    return {
      id: matched.id,
      username: matched.username,
      email: matched.email,
      name: matched.name,
      role: matched.role || "Admin",
    };
  }

  // 2. Check optional server environment credentials
  const envAdmin = getEnvAdminAccount();
  if (
    envAdmin &&
    (envAdmin.username === normalized || envAdmin.email.toLowerCase() === normalized)
  ) {
    let valid = false;
    if (envAdmin.passwordHash) {
      valid = verifyPassword(password, envAdmin.passwordHash);
    } else if (envAdmin.plainPassword) {
      const a = Buffer.from(String(password));
      const b = Buffer.from(String(envAdmin.plainPassword));
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    }
    if (valid) {
      return {
        id: envAdmin.id,
        username: envAdmin.username,
        email: envAdmin.email,
        name: envAdmin.name,
        role: envAdmin.role,
      };
    }
  }

  return null;
}

async function shouldUseSecureCookie() {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (process.env.COOKIE_SECURE === "false") return false;
  if (process.env.VERCEL === "1") return true;
  try {
    const hdrs = await headers();
    const proto = (hdrs.get("x-forwarded-proto") || "").toLowerCase();
    const origin = (hdrs.get("origin") || "").toLowerCase();
    const referer = (hdrs.get("referer") || "").toLowerCase();
    if (
      proto === "https" ||
      origin.startsWith("https://") ||
      referer.startsWith("https://")
    ) {
      return true;
    }
  } catch {
    // Ignore header access errors
  }
  return false;
}

export async function setSessionCookie(user, rememberMe = false) {
  const ttl = rememberMe ? REMEMBER_SESSION_TTL_SECONDS : DEFAULT_SESSION_TTL_SECONDS;
  const token = signSessionToken(
    {
      sub: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
    ttl
  );

  const isSecure = await shouldUseSecureCookie();
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    path: "/",
    ...(rememberMe ? { maxAge: ttl } : {}),
  });
}

export async function clearSessionCookie() {
  const isSecure = await shouldUseSecureCookie();
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifySessionToken(token);
  if (!payload) return null;

  // Verify user is still active in store (unless env admin)
  if (payload.sub !== "env-admin") {
    const admins = readAdmins();
    const user = admins.find((a) => a.id === payload.sub);
    if (!user || user.active === false) {
      return null;
    }
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role || payload.role,
      exp: payload.exp,
    };
  }

  return {
    id: payload.sub,
    username: payload.username,
    email: payload.username,
    name: payload.name,
    role: payload.role,
    exp: payload.exp,
  };
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}

export async function requireAdminApiSession() {
  const session = await getAdminSession();
  if (!session) {
    return {
      errorResponse: NextResponse.json(
        { error: "Unauthorized. Administrator session required." },
        { status: 401 }
      ),
      session: null,
    };
  }
  return { errorResponse: null, session };
}

