import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { activities } from "@/data/site-data";

export const ActivitiesSection = () => {
  return (
    <section id="activities" className="section-shell kid-bg-shell kid-bg-sun kid-scene-festival">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Activities & Events"
            title="Joyful Experiences Beyond the Classroom"
            description="From creative festivals to outdoor play and storytelling circles, every event helps children learn through participation."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {activities.map((activity, index) => (
            <Reveal key={activity.title} delay={index * 0.07}>
              <article className="section-card group h-full overflow-hidden">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-leaf-700">
                    {activity.tag}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl text-slate-900">{activity.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{activity.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
