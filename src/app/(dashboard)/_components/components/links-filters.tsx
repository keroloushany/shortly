"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import type { LinkFilters } from "../types";
import { linksFiltersSchema } from "@/lib/schemas";
import { filtersToHref, hasActiveFilters } from "../filters";
import { PlusIcon, SearchIcon, XIcon } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const STATUS_ITEMS = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "disabled", label: "Disabled" },
  { value: "expired", label: "Expired" },
];
const SORT_ITEMS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "clicks", label: "Most clicks" },
];

export function LinksFilters({ filters }: { filters: LinkFilters }) {
  const router = useRouter();
  const { control, handleSubmit, reset, resetField } = useForm<z.infer<typeof linksFiltersSchema>>({
    resolver: zodResolver(linksFiltersSchema),
    defaultValues: { q: filters.q, status: filters.status, sort: filters.sort },
  });
  const { q, status, sort } = filters;

  useEffect(() => resetField("q", { defaultValue: q }), [q, resetField]);
  useEffect(() => resetField("status", { defaultValue: status }), [status, resetField]);
  useEffect(() => resetField("sort", { defaultValue: sort }), [sort, resetField]);

  const update = (patch: Partial<LinkFilters>) => router.replace(filtersToHref(filters, { ...patch, page: 1 }));
  const active = hasActiveFilters(filters) || filters.sort !== "newest";

  return (
    <form
      role="search"
      aria-label="Filter links"
      onSubmit={handleSubmit(({ q }) => update({ q }))}
    >
      <FieldGroup className="flex flex-col gap-3 lg:flex-row lg:items-start">
        <Controller
          name="q"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="min-w-0 flex-1 gap-2">
              <div className="flex gap-2">
                <div className="relative min-w-0 flex-1">
                  <FieldLabel htmlFor="link-search" className="sr-only">
                    Search links by slug or destination
                  </FieldLabel>
                  <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="link-search"
                    type="search"
                    {...field}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.invalid ? "link-search-error" : undefined}
                    maxLength={200}
                    placeholder="Search links by slug or destination..."
                    className="pl-10"
                    autoComplete="off"
                  />
                </div>
                <Button type="submit" variant="outline" size="icon-lg" aria-label="Search" className="border-border bg-card h-11"><SearchIcon aria-hidden="true" /></Button>
              </div>
              {fieldState.invalid && <FieldError id="link-search-error" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="flex flex-wrap gap-3">
          <Controller
            name="status"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="min-w-0 flex-1 sm:w-36 sm:flex-none">
                <FieldLabel htmlFor="links-status" className="sr-only">Filter by status</FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  items={STATUS_ITEMS}
                  onValueChange={(value) => {
                    const parsed = linksFiltersSchema.shape.status.safeParse(value);
                    if (parsed.success) {
                      field.onChange(parsed.data);
                      update({ status: parsed.data });
                    }
                  }}
                >
                  <SelectTrigger
                    id="links-status"
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.invalid ? "links-status-error" : undefined}
                    className="w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError id="links-status-error" errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="sort"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="min-w-0 flex-1 sm:w-36 sm:flex-none">
                <FieldLabel htmlFor="links-sort" className="sr-only">Sort links</FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  items={SORT_ITEMS}
                  onValueChange={(value) => {
                    const parsed = linksFiltersSchema.shape.sort.safeParse(value);
                    if (parsed.success) {
                      field.onChange(parsed.data);
                      update({ sort: parsed.data });
                    }
                  }}
                >
                  <SelectTrigger
                    id="links-sort"
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.invalid ? "links-sort-error" : undefined}
                    className="w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError id="links-sort-error" errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Link href="/dashboard/links/new" className={buttonVariants({ size: "lg", className: "min-w-36 max-sm:w-full" })}>
            <PlusIcon aria-hidden="true" /> Create link
          </Link>
          {active ? (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={() => {
                reset({ q: "", status: "all", sort: "newest" });
                router.replace("/dashboard");
              }}
            >
              <XIcon className="size-4" />
              Clear filters
            </Button>
          ) : null}
        </div>
      </FieldGroup>
    </form>
  );
}
