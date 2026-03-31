"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navLinks, schoolName } from "@/data/site-data";
import { useLockBodyScroll } from "@/hooks/use-lock-body-scroll";
import { cn } from "@/utils/cn";

import { LinkButton } from "../ui/button";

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
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <nav
        className={cn(
          "w-full overflow-hidden rounded-2xl border border-white/70 px-4 py-3 transition-all duration-300 sm:px-5",
          scrolled ? "bg-white/90 shadow-card backdrop-blur-xl" : "bg-white/80 shadow-card backdrop-blur-md"
        )}
        aria-label="Main navigation"
      >
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Link href="/" className="group flex items-center">
            <div className="relative h-12 w-[190px] sm:h-14 sm:w-[235px] md:w-[260px]">
              <Image
                src="/images/logo-premium.png"
                alt={schoolName + " logo"}
                fill
                priority
                quality={100}
                className="object-contain object-left drop-shadow-[0_2px_6px_rgba(15,23,42,0.14)]"
                sizes="(max-width: 640px) 190px, (max-width: 768px) 235px, 260px"
              />
            </div>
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
      </nav>
    </header>
  );
};
