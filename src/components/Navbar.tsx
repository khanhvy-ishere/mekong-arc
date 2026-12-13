"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/insights", label: "Insights" },
  { href: "/directory", label: "VC Directory" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="hero-midnight sticky top-0 z-50 border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo dark />
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded px-3 py-2 text-sm font-semibold transition ${
                  active ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-crimson" />
                )}
              </Link>
            );
          })}
        </nav>
        <nav className="flex items-center gap-3 sm:hidden" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-semibold ${
                pathname === link.href ? "text-white underline decoration-crimson decoration-2 underline-offset-4" : "text-slate-400"
              }`}
            >
              {link.label === "VC Directory" ? "VC" : link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}