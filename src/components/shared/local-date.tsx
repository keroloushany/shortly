"use client";
import { useLocalDate } from "@/hooks/use-local-date";
type LocalDateProps = { iso: string;  withTime?: boolean; };

export function LocalDate({ iso, withTime = false }: LocalDateProps) {
  const { text, title } = useLocalDate(iso, withTime);

  return (
    <time dateTime={iso} title={title}>
      {text}
    </time>
  );
}