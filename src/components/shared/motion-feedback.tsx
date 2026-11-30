import type { ReactNode } from "react";

export function MotionIcon({ state, children }: { state: string; children: ReactNode }) {
  return (
    <span aria-hidden="true" className="inline-grid shrink-0 place-items-center">
      <span key={state} className="motion-icon col-start-1 row-start-1 inline-flex">
        {children}
      </span>
    </span>
  );
}

export function InViewCard({ className, children }: { index?: number; className: string; children: ReactNode }) {
  return <li className={className}>{children}</li>;
}
