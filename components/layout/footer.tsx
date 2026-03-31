import Image from "next/image";
import Link from "next/link";

import { contactItems, footerLinks, schoolName } from "@/data/site-data";

import { Container } from "../ui/container";

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-leaf-100 bg-gradient-to-b from-leaf-50/80 via-white to-white pt-16">
      <div className="pointer-events-none absolute -top-24 left-0 h-56 w-56 rounded-full bg-sun-100/60 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-64 w-64 rounded-full bg-sky-100/60 blur-3xl" />
      <Container className="relative z-10 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card">
              <div className="relative h-24 w-[280px] sm:h-28 sm:w-[340px]">
                <Image
                  src="/images/logo-premium.png"
                  alt={`${schoolName} logo`}
                  fill
                  quality={100}
                  className="object-contain object-left drop-shadow-[0_2px_6px_rgba(15,23,42,0.14)]"
                  sizes="(max-width: 640px) 280px, 340px"
                />
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600">
              We create a warm, secure, and inspiring preschool journey where children develop confidence, curiosity,
              and kindness through playful learning.
            </p>
            <Link
              href="/admissions#enquiry"
              className="mt-6 inline-flex rounded-full bg-leaf-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf-700"
            >
              Admission Open: Book a Visit
            </Link>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-heading text-xl text-slate-900">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link className="text-slate-600 transition hover:text-leaf-700" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-heading text-xl text-slate-900">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {contactItems.slice(0, 3).map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-slate-800">{item.title}</p>
                  <p>{item.value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-leaf-100 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {schoolName}. All rights reserved.</p>
          <p>Designed for joyful early education experiences.</p>
        </div>
      </Container>
    </footer>
  );
};
