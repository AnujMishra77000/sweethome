import Image from "next/image";

import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { programs } from "@/data/site-data";

export const ProgramsSection = () => {
  return (
    <section id="programs" className="section-shell kid-bg-shell kid-bg-sky kid-scene-learning">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Programs"
            title="Age-Appropriate Classes for Every Stage"
            description="Our curriculum supports social, emotional, language, and cognitive development across all early years."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program, index) => (
            <Reveal key={program.id} delay={index * 0.06}>
              <article className="section-card group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={`${program.title} classroom`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 47vw, 100vw"
                  />
                </div>
                <div className="p-6">
                  <div className="leaf-chip">{program.ageGroup}</div>
                  <h3 className="mt-4 font-heading text-2xl text-slate-900">{program.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{program.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                    {program.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-leaf-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <LinkButton href="/programs" variant="secondary" className="mt-5">
                    View Program Details
                  </LinkButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
