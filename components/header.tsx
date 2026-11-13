"use client";
import Link from "next/link";
import { useRef } from "react";
import { Leaf, Menu } from "lucide-react";
import { navigation, business } from "@/lib/site";
import BookingLink from "./booking-link";
export default function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Farmers Son Resort home">
        <span className="brand-mark">
          <Leaf size={24} strokeWidth={1.5} />
        </span>
        <span>
          FARMERS SON<small>RESORT · SAKLESHPUR</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([n, u]) => (
          <Link href={u} key={u}>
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
      <details className="mobile-nav" ref={menu}>
        <summary aria-label="Open navigation">
          <Menu size={24} />
        </summary>
        <nav aria-label="Mobile navigation">
          {navigation.map(([n, u]) => (
            <Link
              href={u}
              key={u}
              onClick={() => menu.current?.removeAttribute("open")}
            >
              {n}
            </Link>
          ))}
        </nav>
      </details>
    </header>
  );
}
