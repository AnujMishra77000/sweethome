"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WaveDivider } from "@/components/ui/wave-divider";
import { heroSlides } from "@/data/site-data";
import { cn } from "@/utils/cn";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slideThemes = [
  {
    overlay:
      "from-slate-950/72 via-emerald-950/44 to-slate-900/18 md:from-slate-950/62 md:via-emerald-900/34 md:to-slate-900/10",
    badge: "bg-lime-100 text-lime-800",
    counter: "border-lime-200/70 bg-lime-100/18 text-lime-50",
    heading: "from-lime-200 via-emerald-200 to-green-100",
    accent: "from-lime-300 via-emerald-300 to-teal-200",
    body: "text-emerald-50/95",
    primaryButton:
      "bg-gradient-to-r from-lime-300 to-emerald-300 text-emerald-950 shadow-[0_16px_36px_-18px_rgba(52,211,153,0.9)] hover:-translate-y-0.5 hover:from-lime-200 hover:to-emerald-200",
    secondaryButton: "bg-lime-100/14 text-lime-50 ring-1 ring-lime-100/65 backdrop-blur-sm hover:bg-lime-100/22",
    glowA: "bg-emerald-300/22",
    glowB: "bg-lime-200/18"
  },
  {
    overlay:
      "from-slate-950/72 via-cyan-950/42 to-slate-900/18 md:from-slate-950/62 md:via-cyan-900/32 md:to-slate-900/10",
    badge: "bg-sky-100 text-sky-700",
    counter: "border-sky-200/70 bg-sky-100/18 text-cyan-50",
    heading: "from-cyan-200 via-sky-200 to-indigo-200",
    accent: "from-cyan-300 via-sky-300 to-indigo-300",
    body: "text-cyan-50/95",
    primaryButton:
      "bg-gradient-to-r from-cyan-300 to-sky-300 text-cyan-950 shadow-[0_16px_36px_-18px_rgba(56,189,248,0.9)] hover:-translate-y-0.5 hover:from-cyan-200 hover:to-sky-200",
    secondaryButton: "bg-sky-100/14 text-cyan-50 ring-1 ring-sky-100/65 backdrop-blur-sm hover:bg-sky-100/24",
    glowA: "bg-cyan-300/22",
    glowB: "bg-indigo-200/16"
  },
  {
    overlay:
      "from-slate-950/72 via-violet-950/38 to-slate-900/16 md:from-slate-950/62 md:via-violet-900/28 md:to-slate-900/10",
    badge: "bg-violet-100 text-violet-700",
    counter: "border-violet-200/70 bg-violet-100/18 text-violet-50",
    heading: "from-fuchsia-200 via-violet-200 to-sky-200",
    accent: "from-fuchsia-300 via-violet-300 to-sky-300",
    body: "text-violet-50/95",
    primaryButton:
      "bg-gradient-to-r from-fuchsia-300 to-violet-300 text-violet-950 shadow-[0_16px_36px_-18px_rgba(167,139,250,0.9)] hover:-translate-y-0.5 hover:from-fuchsia-200 hover:to-violet-200",
    secondaryButton:
      "bg-violet-100/14 text-violet-50 ring-1 ring-violet-100/65 backdrop-blur-sm hover:bg-violet-100/24",
    glowA: "bg-violet-300/22",
    glowB: "bg-fuchsia-200/16"
  },
  {
    overlay:
      "from-rose-50/82 via-amber-100/52 to-orange-100/26 md:from-rose-50/72 md:via-amber-100/42 md:to-orange-100/18",
    badge: "bg-rose-100 text-rose-800",
    counter: "border-rose-300/70 bg-rose-100/44 text-rose-900",
    heading: "from-red-900 via-rose-900 to-pink-900",
    accent: "from-red-700 via-rose-700 to-pink-700",
    body: "text-rose-950/92",
    primaryButton:
      "bg-gradient-to-r from-rose-300 to-orange-300 text-rose-950 shadow-[0_16px_36px_-18px_rgba(244,114,182,0.7)] hover:-translate-y-0.5 hover:from-rose-200 hover:to-orange-200",
    secondaryButton: "bg-rose-100/52 text-rose-900 ring-1 ring-rose-300/70 backdrop-blur-sm hover:bg-rose-100/66",
    glowA: "bg-rose-300/24",
    glowB: "bg-pink-300/20"
  },
  {
    overlay:
      "from-pink-50/82 via-rose-100/54 to-fuchsia-100/28 md:from-pink-50/72 md:via-rose-100/42 md:to-fuchsia-100/20",
    badge: "bg-pink-100 text-pink-800",
    counter: "border-pink-300/70 bg-pink-100/46 text-pink-900",
    heading: "from-rose-900 via-pink-900 to-fuchsia-900",
    accent: "from-rose-700 via-pink-700 to-fuchsia-700",
    body: "text-pink-950/92",
    primaryButton:
      "bg-gradient-to-r from-pink-300 to-rose-300 text-pink-950 shadow-[0_16px_36px_-18px_rgba(244,114,182,0.72)] hover:-translate-y-0.5 hover:from-pink-200 hover:to-rose-200",
    secondaryButton: "bg-pink-100/52 text-pink-900 ring-1 ring-pink-300/70 backdrop-blur-sm hover:bg-pink-100/66",
    glowA: "bg-pink-300/24",
    glowB: "bg-rose-300/20"
  }
] as const;

export const HeroSection = () => {
  return (
    <section id="top" className="relative overflow-hidden bg-sky-50">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1250}
        loop
        pagination={{ clickable: true }}
        autoplay={{ delay: 6200, disableOnInteraction: false }}
        className="hero-swiper"
      >
        {heroSlides.map((slide, index) => {
          const theme = slideThemes[index % slideThemes.length];

          return (
            <SwiperSlide key={slide.id}>
              <div className="relative min-h-[78vh] lg:min-h-[84vh]">
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.01 }}
                  animate={{ scale: [1.01, 1.04, 1.02], x: [0, -6, 4, 0], y: [0, -4, 2, 0] }}
                  transition={{ duration: 11, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    quality={96}
                    className="object-cover object-center"
                    sizes="100vw"
                  />
                </motion.div>

                <div className={cn("absolute inset-0 bg-gradient-to-r", theme.overlay)} />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-leaf-900/18 to-transparent" />
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <motion.div
                    className={cn("absolute -left-24 top-[18%] h-72 w-72 rounded-full blur-3xl", theme.glowA)}
                    animate={{ y: [0, -18, 0], x: [0, 10, 0], scale: [1, 1.08, 1] }}
                    transition={{ duration: 9.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  />
                  <motion.div
                    className={cn("absolute -right-24 bottom-[14%] h-72 w-72 rounded-full blur-3xl", theme.glowB)}
                    animate={{ y: [0, 16, 0], x: [0, -12, 0], scale: [1, 1.06, 1] }}
                    transition={{ duration: 10.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  />
                </div>

                <Container className="relative z-10 flex min-h-[78vh] items-end py-14 sm:items-center sm:py-16 lg:min-h-[84vh]">
                  <div className="w-full max-w-[52rem] pb-4 sm:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <motion.span
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42 }}
                        className={cn(
                          "inline-flex rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-wide",
                          theme.badge
                        )}
                      >
                        {slide.badge}
                      </motion.span>

                      <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42, delay: 0.06 }}
                        className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-semibold", theme.counter)}
                      >
                        0{index + 1} / 0{heroSlides.length}
                      </motion.span>
                    </div>

                    <motion.h1
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.62, delay: 0.1 }}
                      className={cn(
                        "mt-4 bg-clip-text font-heading text-[2rem] leading-[1.08] text-transparent drop-shadow-[0_8px_20px_rgba(0,0,0,0.36)] sm:mt-5 sm:text-5xl lg:text-6xl",
                        "bg-gradient-to-r",
                        theme.heading
                      )}
                    >
                      {slide.title}
                    </motion.h1>

                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: "140px", opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className={cn("mt-3 h-1.5 rounded-full bg-gradient-to-r sm:mt-4", theme.accent)}
                    />

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.58, delay: 0.22 }}
                      className={cn(
                        "mt-4 max-w-2xl text-[0.95rem] leading-7 drop-shadow-[0_3px_12px_rgba(0,0,0,0.34)] sm:mt-5 sm:text-lg sm:leading-relaxed",
                        theme.body
                      )}
                    >
                      {slide.description}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.58, delay: 0.3 }}
                      className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"
                    >
                      <LinkButton
                        href={slide.primaryCta.href}
                        size="lg"
                        className={cn("w-full justify-center sm:w-auto", theme.primaryButton)}
                      >
                        {slide.primaryCta.label}
                      </LinkButton>
                      <LinkButton
                        href={slide.secondaryCta.href}
                        variant="ghost"
                        size="lg"
                        className={cn("w-full justify-center sm:w-auto", theme.secondaryButton)}
                      >
                        {slide.secondaryCta.label}
                      </LinkButton>
                    </motion.div>
                  </div>
                </Container>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
      <WaveDivider className="-mt-14 text-[#f8fdf4]" />
    </section>
  );
};
