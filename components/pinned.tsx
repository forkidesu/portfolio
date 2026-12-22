import type { ReactNode } from "react";

// Holds a section's content still on the screen while the page scrolls past it.
// The outer layer holds it as the section leaves, the inner one as it arrives.
// The rules are in globals.css, under "section-swap".
export function Pinned({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className="pin-track">
      <div className="pin-outer">
        <div className={`pin-inner ${className ?? ""}`}>{children}</div>
      </div>
    </div>
  );
}
