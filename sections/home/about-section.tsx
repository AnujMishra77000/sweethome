import Image from "next/image";

import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutCards } from "@/data/site-data";

export const AboutSection = () => {
  return (
    <section id="about" className="section-shell kid-bg-shell kid-bg-garden kid-scene-jungle">
      <div className="pointer-events-none absolute -right-6 top-6 hidden h-24 w-24 lg:block">
        <Image src="/images/decor/flower-spray.svg" alt="" fill className="object-contain opacity-85" sizes="96px" />
      </div>
      <div className="pointer-events-none absolute left-0 top-32 hidden h-20 w-28 md:block">
        <Image src="/images/decor/leaf-spray.svg" alt="" fill className="object-contain opacity-85" sizes="112px" />
      </div>

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-4 shadow-soft">
              <div className="relative h-80 overflow-hidden rounded-[1.5rem] sm:h-[420px]">
                <Image
                  src="/images/hero/hero-02-classroom.jpg"
                  alt="Children enjoying learning activities at preschool"
                  fill
                  quality={92}
                  className="object-cover"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </div>
              <div className="absolute left-7 top-8 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-leaf-700 shadow">
                Nature + Play + Care
              </div>
              <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-full bg-sun-100/80 blur-2xl" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="About Our Preschool"
                title="A Warm Jungle-Inspired Home for Early Learning"
                description="At Little Canopy Preschool, we blend structured learning with joy, movement, and nature. Our classrooms are designed to make children feel secure, curious, and excited to explore every day."
              />
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutCards.map((card, index) => (
                <Reveal key={card.title} delay={index * 0.08}>
                  <article className="section-card h-full p-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-leaf-100 text-leaf-700">
                      <DynamicIcon name={card.icon} size={20} />
                    </span>
                    <h3 className="mt-4 font-heading text-2xl text-slate-900">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
