"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/site-data";

import "swiper/css";
import "swiper/css/pagination";

export const TestimonialsSection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-sun kid-scene-festival">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Parent Testimonials"
            title="Families Trust Our Learning Journey"
            description="Parents choose Thrive Pre-School for its safe environment, transparent communication, and joyful progress in children."
            align="center"
          />
        </Reveal>

        <Reveal className="mt-10">
          <Swiper
            modules={[Autoplay, Pagination]}
            loop
            spaceBetween={18}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4600, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 }
            }}
            className="testimonial-swiper pb-10"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.parent}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="section-card h-full p-6"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex gap-1 text-amber-400">
                      {Array.from({ length: item.rating }).map((_, index) => (
                        <Star key={index} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                      <Quote size={15} />
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">“{item.quote}”</p>
                  <div className="mt-5 border-t border-leaf-100 pt-4">
                    <p className="font-semibold text-slate-900">{item.parent}</p>
                    <p className="text-xs text-slate-500">{item.relation}</p>
                  </div>
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </Container>
    </section>
  );
};
