import { randomUUID } from "node:crypto";
import { after, type NextRequest, NextResponse } from "next/server";
import { deriveStatus } from "@/app/(dashboard)/_components/status";
import prisma from "@/lib/prisma";

async function statePage(request: NextRequest, path: string, status: number) {
  const page = await fetch(new URL(path, request.url), { cache: "no-store" });
  return new NextResponse(page.body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

export async function GET(request: NextRequest, ctx: RouteContext<"/r/[slug]">) {
  const { slug } = await ctx.params;
  const link = await prisma.link.findUnique({
    where: { slug },
    select: { id: true, url: true, status: true, expiresAt: true },
  });

  if (!link) return statePage(request, "/link-not-found", 404);

  const status = deriveStatus(link.status === "ACTIVE", link.expiresAt);
  if (status === "expired") return statePage(request, "/link-expired", 410);
  if (status === "disabled") return statePage(request, "/link-disabled", 403);

  after(async () => {
    await prisma.$transaction([
      prisma.click.create({ data: { id: randomUUID(), linkId: link.id } }),
      prisma.link.update({ where: { id: link.id }, data: { clicks: { increment: 1 } } }),
    ]);
  });

  return NextResponse.redirect(link.url, 307);
}
