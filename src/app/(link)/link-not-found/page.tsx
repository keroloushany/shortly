import type { Metadata } from "next";
import { NotFoundContent } from "@/components/shared/not-found-content";

export const metadata: Metadata = { title: "Short link not found", robots: { index: false } };

export default function LinkNotFoundPage() {
  return <NotFoundContent />;
}
