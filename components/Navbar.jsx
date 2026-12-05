"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav>
      <div className="nav-inner">
        <Link href="/" className="brand">
          <span>
            Ishara<span className="brand-dot">.</span>
          </span>
        </Link>
        <div className="nav-links">
          <Link href="/" className={pathname === "/" ? "active" : ""}>
            Overview
          </Link>
          <Link href="/systems" className={pathname === "/systems" ? "active" : ""}>
            Systems Design
          </Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/youtube" className={pathname === "/youtube" ? "active" : ""}>
            YT Live
          </Link>
          <Link href="/zoom" className={pathname === "/zoom" ? "active" : ""}>
            Zoom Demo
          </Link>
          <Link href="/studio" className={pathname === "/studio" ? "active" : ""}>
            Custom Video
          </Link>
        </div>
      </div>
    </nav>
  );
}
