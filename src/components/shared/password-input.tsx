"use client";
import { EyeIcon, EyeOffIcon, LockKeyholeIcon } from "lucide-react";
import { useState } from "react";
import { MotionIcon } from "./motion-feedback";
import { Input } from "@/components/ui/input";

export function PasswordInput(props: Omit<React.ComponentProps<"input">, "type">) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <LockKeyholeIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
      <Input {...props} type={visible ? "text" : "password"} className="h-12 pr-11 pl-12 text-base" />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors duration-125 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <MotionIcon state={visible ? "visible" : "hidden"}>
          {visible ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
        </MotionIcon>
      </button>
    </div>
  );
}
