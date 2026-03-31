import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { teachers } from "@/data/site-data";

export const TeachersSection = () => {
  return (
    <section id="teachers" className="section-shell kid-bg-shell kid-bg-garden kid-scene-playful">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our Educators"
            title="Caring Teachers Who Build Confidence"
            description="Our team brings warmth, skill, and thoughtful guidance to support each child through meaningful early years."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher, index) => (
            <Reveal key={teacher.name} delay={index * 0.07}>
              <article className="section-card group h-full overflow-hidden p-4">
                <div className="relative h-64 overflow-hidden rounded-2xl">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  />
                </div>
                <div className="p-2 pt-4">
                  <h3 className="font-heading text-2xl text-slate-900">{teacher.name}</h3>
                  <p className="text-sm font-semibold text-leaf-700">{teacher.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{teacher.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
