import Image from "next/image";
import { cn } from "@/lib/utils";

type ThemeImageProps = {
  name: string;
  width: number;
  height: number;
  className?: string;
};

export function ThemeImage({ name, width, height, className }: ThemeImageProps) {
  const common = { width, height, unoptimized: true } as const;
  return (
    <>
      <Image alt="" src={`/assets/light/${name}`} className={cn("dark:hidden", className)} {...common} />
      <Image alt="" src={`/assets/dark/${name}`} className={cn("hidden dark:block", className)} {...common} />
    </>
  );
}
