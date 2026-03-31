import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { learningApproach } from "@/data/site-data";

export const LearningApproachSection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-sky kid-scene-learning">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Learning Approach"
            title="How We Help Children Thrive"
            description="We follow a child-centered, experiential approach that balances foundational academics with creativity and confidence building."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {learningApproach.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.07}>
              <article className="section-card h-full p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sun-100 text-amber-700">
                  <DynamicIcon name={pillar.icon} size={18} />
                </span>
                <h3 className="mt-4 font-heading text-xl text-slate-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
