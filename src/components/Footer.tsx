"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialIcons from "@/components/SocialIcons";

export default function Footer() {
  const pathname = usePathname();

  if (
    pathname === "/new-template" ||
    pathname === "/new-templete" ||
    pathname.startsWith("/financerr") ||
    pathname.startsWith("/secuger")
  ) {
    return null;
  }

  return (
    <footer className="border-t border-neutral-200/80 bg-[#faf9f6]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-xs tracking-wider text-neutral-500 sm:flex-row sm:px-10">
        <p>&copy; {new Date().getFullYear()} Alex Mercer. All rights reserved.</p>

        <SocialIcons />

        <div className="flex items-center gap-8 uppercase tracking-[0.18em]">
          <Link
            href="/portfolio"
            className="transition-colors hover:text-neutral-900"
          >
            Archive
          </Link>
          <Link
            href="/about"
            className="transition-colors hover:text-neutral-900"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-neutral-900"
          >
            Inquire
          </Link>
        </div>
      </div>
    </footer>
  );
}
