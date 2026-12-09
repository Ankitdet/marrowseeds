import type { AnchorHTMLAttributes } from "react";

/**
 * Plain anchor instead of next/link: every page is a standalone static HTML file,
 * so full page loads keep the site working from any folder (including file://).
 */
export default function Link(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} />;
}
