"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";

const subscribe = () => () => { };

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";

  function changeTheme() {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof document.startViewTransition !== "function"
    ) {
      setTheme(nextTheme);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      role="switch"
      aria-label="Dark mode"
      aria-checked={dark}
      disabled={!mounted}
      onClick={changeTheme}
    >
      <SunIcon aria-hidden="true" className="size-5 dark:hidden" />
      <MoonIcon aria-hidden="true" className="hidden size-5 dark:block" />
    </Button>
  );
}
