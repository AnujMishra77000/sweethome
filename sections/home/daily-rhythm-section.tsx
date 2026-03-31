import Image from "next/image";

import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { dailyRhythmSteps } from "@/data/site-data";

export const DailyRhythmSection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-garden kid-scene-learning">
      <div className="pointer-events-none absolute -right-5 top-8 hidden h-24 w-28 md:block">
        <Image src="/images/decor/balloons.svg" alt="" fill className="object-contain opacity-85" sizes="112px" />
      </div>

      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="A Day At Preschool"
            title="A Structured Rhythm That Feels Joyful"
            description="Our daily flow balances guided learning, exploration, movement, and emotional comfort so children stay engaged and confident."
            align="center"
          />
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-5xl">
          <div className="pointer-events-none absolute bottom-0 left-[22px] top-2 hidden w-[2px] bg-gradient-to-b from-leaf-200 via-sky-200 to-sun-200 md:block" />

          <div className="grid gap-4">
            {dailyRhythmSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="section-card grid gap-4 p-5 sm:p-6 md:grid-cols-[auto_1fr_auto] md:items-center">
                  <div className="flex items-center gap-3 md:min-w-[145px]">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-leaf-100 text-leaf-700">
                      <DynamicIcon name={step.icon} size={20} />
                    </span>
                    <p className="text-sm font-bold tracking-wide text-leaf-700">{step.time}</p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl text-slate-900">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>

                  <span className="justify-self-start rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700 md:justify-self-end">
                    Step {index + 1}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
