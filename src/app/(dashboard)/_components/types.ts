export type LinkStatus = "active" | "disabled" | "expired";

export type LinkDto = {
  id: string;
  slug: string;
  shortUrl: string;
  destinationUrl: string;
  enabled: boolean;
  expiresAt: string | null;
  createdAt: string;
  clicks: number;
  status: LinkStatus;
};

export type LinkFilters = {
  q: string;
  status: LinkStatus | "all";
  sort: "newest" | "oldest" | "clicks";
  page: number;
};

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string; field?: "destinationUrl" | "slug" | "expiresAt" };

export const RANGES = [7, 30, 90] as const;
export type Range = (typeof RANGES)[number];

export type LinkStats = {
  totalClicks: number;
  periodClicks: number;
  activeDays: number;
  lastClickAt: string | null;
  daily: { date: string; clicks: number }[];
};
