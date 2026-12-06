"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { navItems, profile } from "@/constants";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "enter-down fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        isScrolled || menuOpen
          ? "bg-background/85 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/30"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="container mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8"
      >
        <a
          href="#home"
          className="flex items-center rounded font-mono text-xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Adham El-Gazoly — back to top"
        >
          <span aria-hidden="true" className="text-accent">
            $
          </span>
          <span aria-hidden="true" className="ml-[0.6ch] text-white">
            ae
          </span>
          <span
            aria-hidden="true"
            className="cursor-blink ml-[0.15ch] inline-block h-[1.05em] w-[0.55ch] bg-emerald-400"
          />
        </a>

        <div className="relative isolate hidden items-center gap-1 md:flex">
          {navItems.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active === href
                  ? "text-emerald-200"
                  : "text-foreground/75 hover:text-foreground",
              )}
            >
              {active === href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full border border-accent/30 bg-accent/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              {label}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-2 text-sm font-medium text-emerald-200 transition-colors hover:bg-accent/10 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full text-foreground md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <ul className="container mx-auto flex flex-col gap-1 px-5 py-4">
              {navItems.map(({ label, href }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === href ? "location" : undefined}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active === href
                        ? "bg-accent/10 text-accent"
                        : "text-foreground/85",
                    )}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-accent px-3 py-3 font-semibold text-black"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View CV
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
