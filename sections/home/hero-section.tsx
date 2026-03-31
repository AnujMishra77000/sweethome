"use client";

import { motion } from "framer-motion";
import { Bird, CloudSun, Leaf, Sparkles } from "lucide-react";
import Image from "next/image";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WaveDivider } from "@/components/ui/wave-divider";
import { heroSlides } from "@/data/site-data";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const floatingIcons = [
  { icon: Leaf, top: "16%", left: "9%", delay: 0.2 },
  { icon: Bird, top: "24%", right: "14%", delay: 0.45 },
  { icon: CloudSun, bottom: "18%", right: "10%", delay: 0.65 },
  { icon: Sparkles, bottom: "30%", left: "14%", delay: 0.9 }
];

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
        autoplay={{ delay: 6400, disableOnInteraction: false }}
        className="hero-swiper"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="relative min-h-[78vh] lg:min-h-[84vh]">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.03 }}
                animate={{ scale: [1.03, 1.1, 1.06], x: [0, -10, 8, 0], y: [0, -8, 4, 0] }}
                transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  quality={94}
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/84 via-slate-900/58 to-slate-900/32 md:from-slate-950/68 md:via-slate-900/40 md:to-slate-900/18" />
              <div className="absolute inset-0 bg-hero-glow" />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-leaf-900/20 to-transparent" />

              <motion.div
                className="pointer-events-none absolute -left-8 top-24 z-[2] hidden h-24 w-36 md:block lg:h-28 lg:w-44"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <Image src="/images/decor/leaf-spray.svg" alt="" fill className="object-contain" sizes="176px" />
              </motion.div>

              <motion.div
                className="pointer-events-none absolute -right-6 top-16 z-[2] hidden h-32 w-32 lg:block"
                animate={{ y: [0, -6, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 4.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <Image src="/images/decor/flower-spray.svg" alt="" fill className="object-contain" sizes="128px" />
              </motion.div>

              <motion.div
                className="pointer-events-none absolute -left-8 bottom-2 z-[2] hidden h-36 w-28 xl:block"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <Image src="/images/decor/tree-cartoon.svg" alt="" fill className="object-contain" sizes="112px" />
              </motion.div>

              <motion.div
                className="pointer-events-none floating-cloud absolute right-6 top-[18%] z-[2] hidden h-16 w-20 xl:block"
                animate={{ x: [0, 6, 0], y: [0, -3, 0] }}
                transition={{ duration: 3.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <Image src="/images/decor/butterfly.svg" alt="" fill className="object-contain" sizes="80px" />
              </motion.div>

              {floatingIcons.map((item, iconIndex) => (
                <motion.div
                  key={`${slide.id}-${iconIndex}`}
                  className="pointer-events-none absolute z-[2] hidden h-12 w-12 items-center justify-center rounded-full bg-white/18 text-white/90 backdrop-blur md:flex"
                  style={{ top: item.top, left: item.left, right: item.right, bottom: item.bottom }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
                  transition={{ duration: 3.4, repeat: Number.POSITIVE_INFINITY, delay: item.delay, ease: "easeInOut" }}
                >
                  <item.icon size={20} />
                </motion.div>
              ))}

              <Container className="relative z-10 flex min-h-[78vh] items-center py-16 lg:min-h-[84vh]">
                <div className="w-full max-w-3xl rounded-[2rem] border border-white/25 bg-slate-900/28 p-5 backdrop-blur-[3px] sm:p-7 lg:max-w-[52rem] lg:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <motion.span
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45 }}
                      className="inline-flex rounded-full bg-sun-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700"
                    >
                      {slide.badge}
                    </motion.span>

                    <span className="inline-flex rounded-full border border-white/35 bg-white/15 px-3 py-1 text-xs font-semibold text-white/95">
                      0{index + 1} / 0{heroSlides.length}
                    </span>
                  </div>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.08 }}
                    className="mt-5 font-heading text-4xl text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.36)] sm:text-5xl lg:text-6xl"
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.16 }}
                    className="mt-5 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.34)] sm:text-lg"
                  >
                    {slide.description}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.26 }}
                    className="mt-8 flex flex-wrap gap-3"
                  >
                    <LinkButton href={slide.primaryCta.href} size="lg">
                      {slide.primaryCta.label}
                    </LinkButton>
                    <LinkButton href={slide.secondaryCta.href} variant="ghost" size="lg">
                      {slide.secondaryCta.label}
                    </LinkButton>
                  </motion.div>
                </div>
              </Container>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <WaveDivider className="-mt-14 text-[#f8fdf4]" />
    </section>
  );
};
