"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navLinks, schoolName } from "@/data/site-data";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { cn } from "@/utils/cn";

import { LinkButton } from "../ui/button";
import { BrandMark } from "../ui/brand-mark";
import { Container } from "../ui/container";

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "w-full border-b border-white/60 transition-all duration-300",
          scrolled ? "bg-white/92 shadow-card backdrop-blur-xl" : "bg-white/82 backdrop-blur-md"
        )}
        aria-label="Main navigation"
      >
        <Container className="py-3 sm:py-4">
          <div className="relative z-10 flex items-center justify-between gap-3">
            <Link href="/" aria-label={`${schoolName} home`} className="group flex items-center">
              <BrandMark className="origin-left transition duration-300 group-hover:scale-[1.03]" />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200",
                        isActive ? "bg-leaf-200 text-leaf-800" : "text-slate-700 hover:bg-leaf-100 hover:text-leaf-800"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="hidden items-center gap-3 lg:flex">
              <LinkButton href="/contact" variant="secondary" size="md">
                Contact Us
              </LinkButton>
              <LinkButton href="/admissions#enquiry" size="md">
                Admission Open
              </LinkButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-leaf-200 text-leaf-800 transition hover:bg-leaf-300 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <AnimatePresence>
            {mobileOpen ? (
              <motion.div
                className="overflow-hidden lg:hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mt-4 space-y-2 border-t border-leaf-200/85 pt-4">
                  {navLinks.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "block rounded-xl px-4 py-3 text-sm font-semibold",
                          isActive ? "bg-leaf-200 text-leaf-800" : "bg-white text-slate-700"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                    <LinkButton href="/admissions#enquiry" className="w-full justify-center">
                      Book a Visit
                    </LinkButton>
                    <LinkButton href="/contact" variant="secondary" className="w-full justify-center">
                      Contact Us
                    </LinkButton>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </Container>
      </nav>
    </header>
  );
};
