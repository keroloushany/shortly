import "server-only";
import type { Link, Prisma } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";
import { buildShortUrl } from "@/lib/utils";
import { deriveStatus } from "./status";
import type { LinkDto, LinkFilters, LinkStats, Range } from "./types";

export const PAGE_SIZE = 10;

export function toLinkDto(link: Link): LinkDto {
  const enabled = link.status === "ACTIVE";
  return {
    id: link.id,
    slug: link.slug,
    shortUrl: buildShortUrl(link.slug),
    destinationUrl: link.url,
    enabled,
    expiresAt: link.expiresAt?.toISOString() ?? null,
    createdAt: link.createdAt.toISOString(),
    clicks: link.clicks,
    status: deriveStatus(enabled, link.expiresAt),
  };
}

function statusWhere(status: LinkFilters["status"], now: Date): Prisma.LinkWhereInput {
  switch (status) {
    case "disabled":
      return { status: "INACTIVE" };
    case "expired":
      return { status: "ACTIVE", expiresAt: { lte: now } };
    case "active":
      return { status: "ACTIVE", OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] };
    default:
      return {};
  }
}

export async function listLinks(userId: string, filters: LinkFilters) {
  const now = new Date();
  const where: Prisma.LinkWhereInput = {
    userId,
    ...statusWhere(filters.status, now),
    ...(filters.q
      ? {
        AND: [
          {
            OR: [
              { slug: { contains: filters.q, mode: "insensitive" } },
              { url: { contains: filters.q, mode: "insensitive" } },
            ],
          },
        ],
      }
      : {}),
  };
  const orderBy: Prisma.LinkOrderByWithRelationInput =
    filters.sort === "clicks"
      ? { clicks: "desc" }
      : { createdAt: filters.sort === "oldest" ? "asc" : "desc" };

  const [total, rows] = await Promise.all([
    prisma.link.count({ where }),
    prisma.link.findMany({
      where,
      orderBy: [orderBy, { id: "asc" }],
      skip: (filters.page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);
  return { items: rows.map(toLinkDto), total, page: filters.page, pageSize: PAGE_SIZE };
}

export async function getSummary(userId: string) {
  const now = new Date();
  const [totalLinks, clicks, activeLinks] = await Promise.all([
    prisma.link.count({ where: { userId } }),
    prisma.link.aggregate({ where: { userId }, _sum: { clicks: true } }),
    prisma.link.count({ where: { userId, ...statusWhere("active", now) } }),
  ]);
  return { totalLinks, totalClicks: clicks._sum.clicks ?? 0, activeLinks };
}

export async function getLink(userId: string, id: string) {
  const link = await prisma.link.findFirst({ where: { id, userId } });
  return link ? toLinkDto(link) : null;
}

const DAY_MS = 86_400_000;

export async function getLinkStats(linkId: string, totalClicks: number, range: Range): Promise<LinkStats> {
  const todayUtc = new Date(new Date().toISOString().slice(0, 10) + "T00:00:00.000Z");
  const since = new Date(todayUtc.getTime() - (range - 1) * DAY_MS);

  const [rows, last] = await Promise.all([
    prisma.$queryRaw<{ day: string; clicks: number }[]>`
      SELECT to_char(date_trunc('day', "createdAt"), 'YYYY-MM-DD') AS day, COUNT(*)::int AS clicks
      FROM "Click"
      WHERE "linkId" = ${linkId} AND "createdAt" >= ${since}
      GROUP BY 1`,
    prisma.click.findFirst({ where: { linkId }, orderBy: { createdAt: "desc" }, select: { createdAt: true } }),
  ]);

  const byDay = new Map(rows.map((row) => [row.day, row.clicks]));
  const daily = Array.from({ length: range }, (_, i) => {
    const date = new Date(since.getTime() + i * DAY_MS).toISOString().slice(0, 10);
    return { date, clicks: byDay.get(date) ?? 0 };
  });

  return {
    totalClicks,
    periodClicks: daily.reduce((sum, d) => sum + d.clicks, 0),
    activeDays: daily.filter((d) => d.clicks > 0).length,
    lastClickAt: last?.createdAt.toISOString() ?? null,
    daily,
  };
}
