// Cookie-based admin auth. The session cookie holds an HMAC of the admin
// username keyed by the admin password — so a valid cookie can only be minted
// by someone who knew the credentials, and it's verified the same way on every
// request without storing anything server-side.
//
// Uses Web Crypto (crypto.subtle), which is available in both the Node.js
// runtime (proxy + server actions) and the Edge runtime.

export const ADMIN_COOKIE = "mw_admin";

function toBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** The expected session token for the configured credentials, or null if unset. */
export async function adminToken(): Promise<string | null> {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) return null;

  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(pass),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(`admin:${user}`));
  return toBase64Url(sig);
}

export function checkCredentials(user: string, pass: string): boolean {
  return user === process.env.ADMIN_USER && pass === process.env.ADMIN_PASSWORD;
}
