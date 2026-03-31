import type { Metadata } from "next";
import Image from "next/image";

import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { programs } from "@/data/site-data";
import { PageHero } from "@/sections/shared/page-hero";

export const metadata: Metadata = {
  title: "Programs"
};

const routine = [
  "Welcome circle and mindfulness warm-up",
  "Guided literacy and numeracy activities",
  "Creative exploration (art, music, storytelling)",
  "Nutritious snack and social conversation",
  "Outdoor or motor-skill play session",
  "Reflection, recap, and home handover"
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        badge="Our Programs"
        title="Thoughtfully Designed Classes for Early Learners"
        description="Each program blends structure, creativity, and emotional support to help children become confident school-ready learners."
        image="/images/client/photo-1567746455504-cb3213f8f5b8.avif"
      />

      <section className="section-shell kid-bg-shell kid-bg-meadow kid-scene-learning pt-6 sm:pt-8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Class Offerings"
              title="Choose the Right Program by Age"
              description="We offer stage-wise development pathways from Play Group to Senior KG, along with flexible Daycare support."
              align="center"
            />
          </Reveal>

          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {programs.map((program, index) => (
              <Reveal key={program.id} delay={index * 0.07}>
                <article className="section-card group overflow-hidden p-4 sm:p-5">
                  <div className="grid gap-4 sm:grid-cols-[220px_1fr]">
                    <div className="relative h-52 overflow-hidden rounded-2xl sm:h-full">
                      <Image
                        src={program.image}
                        alt={`${program.title} program`}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                        sizes="(min-width: 1024px) 20vw, 100vw"
                      />
                    </div>
                    <div>
                      <div className="leaf-chip">{program.ageGroup}</div>
                      <h2 className="mt-3 font-heading text-3xl text-slate-900">{program.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{program.description}</p>
                      <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                        {program.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-sky-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-shell kid-bg-shell kid-bg-sun kid-scene-festival">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <div className="section-card p-7">
                <h2 className="font-heading text-3xl text-slate-900">Sample Daily Routine</h2>
                <ul className="mt-5 space-y-2 text-sm text-slate-600">
                  {routine.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-leaf-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="section-card h-full p-7">
                <h2 className="font-heading text-3xl text-slate-900">Need Guidance?</h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Unsure which class fits your child best? Book a counseling session and we will recommend the right
                  age-appropriate pathway.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <LinkButton href="/admissions#enquiry" size="md">
                    Book Counseling
                  </LinkButton>
                  <LinkButton href="/contact" variant="secondary" size="md">
                    Contact Team
                  </LinkButton>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
