import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { cache } from "react";
import { env } from "@/lib/config/env";
import type { LoginResult } from "@/types/auth";

// Token dan data user disimpan terenkripsi (AES-256-GCM) di cookie httpOnly,
// sehingga tidak bisa dibaca atau diubah dari browser.
export type Session = LoginResult & { expiresAt: number };

const key = createHash("sha256").update(env.SESSION_SECRET).digest();

function encrypt(session: Session) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(session), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), data]).toString("base64url");
}

function decrypt(value: string): Session | null {
  try {
    const raw = Buffer.from(value, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", key, raw.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(raw.subarray(12, 28));
    const text = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
    return JSON.parse(text) as Session;
  } catch {
    return null;
  }
}

export async function createSession(result: LoginResult) {
  const expiresAt = Date.now() + env.SESSION_MAX_AGE * 1000;
  (await cookies()).set(env.SESSION_COOKIE_NAME, encrypt({ ...result, expiresAt }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: env.SESSION_MAX_AGE,
    path: "/",
  });
}

/** Di-cache per request, aman dipanggil berkali-kali. */
export const getSession = cache(async (): Promise<Session | null> => {
  const value = (await cookies()).get(env.SESSION_COOKIE_NAME)?.value;
  const session = value ? decrypt(value) : null;
  return session && session.expiresAt > Date.now() ? session : null;
});

export async function destroySession() {
  (await cookies()).delete(env.SESSION_COOKIE_NAME);
}
