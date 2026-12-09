"use client";

import Image from "next/image";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";

const isActive = (pathname: string, href: string) =>
  href !== "#" && (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function Navbar() {
  const pathname = usePathname();
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 45);
    const onClickOutside = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenDropdown(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClickOutside);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  const closeAll = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <nav
      ref={navRef}
      className={`navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0 ${
        sticky ? "sticky-top shadow-sm" : ""
      }`}
    >
      <Link href="/" className="navbar-brand p-0" onClick={closeAll}>
        <Image src="/img/logo.jpeg" alt="Marrow Seeds logo" width={400} height={197} loading="eager" />
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="fa fa-bars" />
      </button>
      <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
        <div className="navbar-nav ms-auto py-0">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label} className="nav-item dropdown">
                <a
                  href="#"
                  className={`nav-link dropdown-toggle ${
                    item.children.some((c) => isActive(pathname, c.href)) ? "active" : ""
                  }`}
                  aria-expanded={openDropdown === item.label}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenDropdown((cur) => (cur === item.label ? null : item.label));
                  }}
                >
                  {item.label}
                </a>
                <div className={`dropdown-menu m-0 ${openDropdown === item.label ? "show" : ""}`}>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`dropdown-item ${isActive(pathname, child.href) ? "active" : ""}`}
                      onClick={closeAll}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item nav-link ${isActive(pathname, item.href) ? "active" : ""}`}
                onClick={closeAll}
              >
                {item.label}
              </Link>
            ),
          )}
        </div>
      </div>
    </nav>
  );
}
