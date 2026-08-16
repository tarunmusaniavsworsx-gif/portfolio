"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

export function Navbar({
  companyName,
  tagline,
}: {
  companyName: string;
  tagline?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const overHero =
    pathname === "/" || (pathname.startsWith("/projects/") && pathname.length > 10);
  const light = overHero && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "bg-background/90 backdrop-blur-sm" : "bg-transparent"
      } ${light ? "text-background" : "text-foreground"}`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-12">
        <Link
          href="/"
          className="font-display text-xl leading-none tracking-tight md:text-2xl"
          onClick={() => setOpen(false)}
        >
          {companyName}
          {tagline && (
            <span
              className={`ml-3 hidden align-middle text-[0.6875rem] uppercase tracking-[0.22em] md:inline ${
                light ? "text-background/70" : "text-muted-foreground"
              }`}
            >
              {tagline}
            </span>
          )}
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {links.slice(1).map((l) => {
            const active = pathname === l.to;
            return (
              <li key={l.to}>
                <Link
                  href={l.to}
                  className={`link-underline text-[0.8rem] uppercase tracking-[0.18em] ${
                    active ? "opacity-100" : "opacity-60 transition-opacity hover:opacity-100"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-8 w-8 flex-col items-end justify-center gap-[6px] md:hidden"
        >
          <span
            className={`block h-px bg-current transition-all duration-300 ${open ? "w-6 translate-y-[3.5px] rotate-45" : "w-6"}`}
          />
          <span
            className={`block h-px bg-current transition-all duration-300 ${open ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4"}`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {links.map((l) => (
                <li key={l.to} className="border-b border-border/60 last:border-none">
                  <Link
                    href={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-2xl"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
