export function getAppOrigin() {
    return (process.env.BETTER_AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

export function buildShortUrl(slug: string) {
    return `${getAppOrigin()}/r/${slug}`;
}

export { cn } from "cn"