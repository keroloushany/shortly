import type { LinkFilters, LinkStatus } from "./types";

type SearchParams = Record<string, string | string[] | undefined>;

const STATUSES: LinkStatus[] = ["active", "disabled", "expired"];
const SORTS: LinkFilters["sort"][] = ["newest", "oldest", "clicks"];

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function parseFilters(params: SearchParams): LinkFilters {
  const status = first(params.status);
  const sort = first(params.sort);
  const page = Number.parseInt(first(params.page) ?? "1", 10);
  return {
    q: (first(params.q) ?? "").trim().slice(0, 200),
    status: STATUSES.includes(status as LinkStatus) ? (status as LinkStatus) : "all",
    sort: SORTS.includes(sort as LinkFilters["sort"]) ? (sort as LinkFilters["sort"]) : "newest",
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function hasActiveFilters(filters: LinkFilters) {
  return filters.q !== "" || filters.status !== "all";
}

export function filtersToHref(filters: LinkFilters, overrides: Partial<LinkFilters> = {}) {
  const next = { ...filters, ...overrides };
  const query = new URLSearchParams();
  if (next.q) query.set("q", next.q);
  if (next.status !== "all") query.set("status", next.status);
  if (next.sort !== "newest") query.set("sort", next.sort);
  if (next.page > 1) query.set("page", String(next.page));
  const string = query.toString();
  return string ? `/dashboard?${string}` : "/dashboard";
}
