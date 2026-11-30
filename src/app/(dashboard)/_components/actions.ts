"use server";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import type { ActionResult, LinkDto } from "./types";
import prisma from "@/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";
import { getSessionUser } from "@/lib/session";
import { toLinkDto } from "./queries";
import { createLinkSchema, updateLinkSchema } from "@/lib/schemas";

const SLUG_ALPHABET = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const UNAUTHORIZED = "Your session has expired. Sign in again to continue.";
const NOT_FOUND = "That link no longer exists.";
const PAST_EXPIRY = "Choose an expiration that is in the future.";

function randomSlug(length = 6) {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => SLUG_ALPHABET[b % SLUG_ALPHABET.length]).join("");
}

function isUniqueViolation(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

function fieldError(error: { issues: { path: PropertyKey[]; message: string }[] }): ActionResult<never> {
  const [issue] = error.issues;
  const field = issue.path[0];
  return {
    ok: false,
    error: issue.message,
    field: field === "destinationUrl" || field === "slug" || field === "expiresAt" ? field : undefined,
  };
}

export async function createLink(input: unknown): Promise<ActionResult<LinkDto>> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: UNAUTHORIZED };

  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) return fieldError(parsed.error);
  const { destinationUrl, slug, expiresAt } = parsed.data;

  const expires = expiresAt ? new Date(expiresAt) : null;
  if (expires && expires <= new Date()) return { ok: false, error: PAST_EXPIRY, field: "expiresAt" };

  const attempts = slug ? 1 : 5;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const link = await prisma.link.create({
        data: {
          id: randomUUID(),
          url: destinationUrl,
          slug: slug || randomSlug(),
          expiresAt: expires,
          userId: user.id,
        },
      });
      revalidatePath("/dashboard");
      return { ok: true, data: toLinkDto(link) };
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;
      if (slug) return { ok: false, error: "That slug is already taken. Try another.", field: "slug" };
    }
  }
  return { ok: false, error: "Couldn't generate a unique slug. Please try again." };
}

export async function updateLink(id: string, input: unknown): Promise<ActionResult<LinkDto>> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: UNAUTHORIZED };

  const parsed = updateLinkSchema.safeParse(input);
  if (!parsed.success) return fieldError(parsed.error);
  const { destinationUrl, expiresAt, enabled } = parsed.data;

  const existing = await prisma.link.findFirst({ where: { id, userId: user.id } });
  if (!existing) return { ok: false, error: NOT_FOUND };

  const expires = expiresAt ? new Date(expiresAt) : null;

  const changed = (expires?.getTime() ?? null) !== (existing.expiresAt?.getTime() ?? null);
  if (changed && expires && expires <= new Date()) {
    return { ok: false, error: PAST_EXPIRY, field: "expiresAt" };
  }

  const link = await prisma.link.update({
    where: { id },
    data: { url: destinationUrl, expiresAt: expires, status: enabled ? "ACTIVE" : "INACTIVE" },
  });
  revalidatePath("/dashboard");
  return { ok: true, data: toLinkDto(link) };
}

export async function setLinkEnabled(id: string, enabled: boolean): Promise<ActionResult<LinkDto>> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: UNAUTHORIZED };

  const { count } = await prisma.link.updateMany({
    where: { id, userId: user.id },
    data: { status: enabled ? "ACTIVE" : "INACTIVE" },
  });
  if (count === 0) return { ok: false, error: NOT_FOUND };

  const link = await prisma.link.findUniqueOrThrow({ where: { id } });
  revalidatePath("/dashboard");
  return { ok: true, data: toLinkDto(link) };
}

export async function deleteLink(id: string): Promise<ActionResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: UNAUTHORIZED };

  const { count } = await prisma.link.deleteMany({ where: { id, userId: user.id } });
  if (count === 0) return { ok: false, error: NOT_FOUND };

  revalidatePath("/dashboard");
  return { ok: true, data: undefined };
}
