import { z } from "zod";

const CONTROL_OR_SPACE = /[\s\u0000-\u001f\u007f]/;

export const destinationUrlSchema = z
  .string()
  .trim()
  .min(1, "Enter a destination URL.")
  .max(2048, "That URL is too long (2,048 characters max).")
  .refine((value) => !CONTROL_OR_SPACE.test(value), "URLs can't contain spaces or control characters.")
  .refine((value) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }, "Enter a full URL, like https://example.com/page.")
  .refine((value) => {
    try {
      const { protocol } = new URL(value);
      return protocol === "http:" || protocol === "https:";
    } catch {
      return true;
    }
  }, "Only http:// and https:// URLs are supported.")
  .refine((value) => {
    try {
      const url = new URL(value);
      return !url.username && !url.password;
    } catch {
      return true;
    }
  }, "URLs with embedded credentials aren't allowed.");

export const slugSchema = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9_-]*$/, "Use letters, numbers, hyphens and underscores only.")
  .refine((value) => value === "" || value.length >= 3, "Use at least 3 characters.")
  .refine((value) => value.length <= 32, "Use 32 characters or fewer.");

export const expiresAtSchema = z.iso.datetime().nullable();

export const createLinkSchema = z.object({
  destinationUrl: destinationUrlSchema,
  slug: slugSchema.optional(),
  expiresAt: expiresAtSchema.optional(),
});

export const updateLinkSchema = z.object({
  destinationUrl: destinationUrlSchema,
  expiresAt: expiresAtSchema,
  enabled: z.boolean(),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
export type UpdateLinkInput = z.infer<typeof updateLinkSchema>;

export const signInSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

export const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(1, "Enter your name.").max(80, "Use 80 characters or fewer."),
  password: z.string().min(8, "Use at least 8 characters.").max(128, "Use 128 characters or fewer."),
});

export const heroShortenerSchema = z.object({ destinationUrl: destinationUrlSchema });

export const linkFormSchema = z.object({
  destinationUrl: destinationUrlSchema,
  slug: slugSchema,
  enabled: z.boolean(),
  expiresAt: expiresAtSchema,
});

export const linksFiltersSchema = z.object({
  q: z.string().trim().max(200, "Use 200 characters or fewer."),
  status: z.enum(["all", "active", "disabled", "expired"]),
  sort: z.enum(["newest", "oldest", "clicks"]),
});

function shortLinkPath(value: string, origin: string) {
  try {
    const input = value.trim();
    const url = new URL(input.startsWith("/") ? input : /^https?:\/\//i.test(input) ? input : `https://${input}`, origin);
    if (url.host === new URL(origin).host && !url.username && !url.password && /^\/r\/[A-Za-z0-9_-]{1,32}$/.test(url.pathname)) {
      return url.pathname;
    }
  } catch {
    return null;
  }
  return null;
}

export function createShortLinkCheckerSchema(getOrigin: () => string) {
  return z.object({
    shortLink: z.string().transform((value, ctx) => {
      const path = shortLinkPath(value, getOrigin());
      if (path) return path;
      ctx.addIssue({ code: "custom", message: "Enter a short link on this site, such as /r/your-link." });
      return z.NEVER;
    }),
  });
}
