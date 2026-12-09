import type { ReactNode } from "react";

/** Centered, decorated section heading used across every page. */
export function SectionTitle({
  children,
  className = "mb-5",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`section-title ${className}`}>
      <div className="sub-style">
        <h4 className="sub-title px-3 mb-0">{children}</h4>
      </div>
    </div>
  );
}
