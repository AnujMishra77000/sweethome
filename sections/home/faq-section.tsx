"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/data/site-data";
import { cn } from "@/utils/cn";

export const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="section-shell kid-bg-shell kid-bg-sky kid-scene-learning">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Everything Parents Commonly Ask"
            description="Find quick answers on admissions, age criteria, timings, daycare, and safety practices."
            align="center"
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <Reveal key={faq.question} delay={index * 0.05}>
                <article className="section-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-slate-900">{faq.question}</span>
                    <ChevronDown className={cn("shrink-0 text-leaf-700 transition", isOpen && "rotate-180")} size={18} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
