import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export function createOrderAccessToken() {
  const token = randomBytes(32).toString("base64url");
  return {
    token,
    hash: hashOrderAccessToken(token),
  };
}

export function verifyOrderAccessToken(token: string | undefined, expectedHash: string | null | undefined) {
  if (!token || !expectedHash) return false;

  const received = Buffer.from(hashOrderAccessToken(token));
  const expected = Buffer.from(expectedHash);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

function hashOrderAccessToken(token: string) {
  return createHash("sha256").update(token, "utf8").digest("hex");
}
