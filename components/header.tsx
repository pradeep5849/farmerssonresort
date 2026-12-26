"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Menu } from "lucide-react";
import { navigation, business } from "@/lib/site";
import Brand from "./brand";
import BookingLink from "./booking-link";
export default function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function cancelClose() {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = null;
  }
  function closeMenu() {
    cancelClose();
    menu.current?.removeAttribute("open");
  }
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target))
        menu.current?.removeAttribute("open");
    };
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    };
  }, []);
  return (
    <header className="site-header">
      <Brand priority />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([n, u]) => (
          <Link prefetch={false} href={u} key={u}>
            {n}
          </Link>
        ))}
      </nav>
      <BookingLink
        href={business.phoneHref}
        kind="phone"
        placement="header"
        className="header-cta"
      >
        Enquire now ↗
      </BookingLink>
      <details
        className="mobile-nav"
        ref={menu}
        onPointerEnter={cancelClose}
        onPointerLeave={(event) => {
          if (
            event.pointerType !== "mouse" ||
            menu.current?.querySelector(":focus-visible")
          )
            return;
          cancelClose();
          // Allow crossing the small gap from the toggle to the dropdown.
          leaveTimer.current = setTimeout(closeMenu, 150);
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node))
            closeMenu();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            closeMenu();
            menu.current?.querySelector("summary")?.focus();
          }
        }}
      >
        <summary aria-label="Open navigation">
          <Menu size={24} />
        </summary>
        <nav aria-label="Mobile navigation">
          {navigation.map(([n, u]) => (
            <Link prefetch={false} href={u} key={u} onClick={closeMenu}>
              {n}
            </Link>
          ))}
        </nav>
      </details>
    </header>
  );
}
