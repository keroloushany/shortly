import type { LinkStatus } from "./types";

export function deriveStatus(enabled: boolean, expiresAt: Date | null, now = new Date()): LinkStatus {
  if (!enabled) return "disabled";
  if (expiresAt && expiresAt <= now) return "expired";
  return "active";
}
