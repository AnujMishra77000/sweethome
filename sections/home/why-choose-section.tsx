import Image from "next/image";

import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { whyChooseItems } from "@/data/site-data";

export const WhyChooseSection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-meadow kid-scene-playful">
      <div className="pointer-events-none absolute -right-8 top-8 hidden h-20 w-28 md:block">
        <Image src="/images/decor/leaf-spray.svg" alt="" fill className="object-contain opacity-80" sizes="112px" />
      </div>
      <div className="pointer-events-none absolute -left-6 bottom-0 hidden h-28 w-20 xl:block">
        <Image src="/images/decor/tree-cartoon.svg" alt="" fill className="object-contain opacity-75" sizes="80px" />
      </div>

      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Trusted by Parents, Loved by Little Learners"
            description="Every child receives personal attention in a secure, cheerful, and skill-rich environment designed for healthy growth."
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="section-card group h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-500 transition group-hover:scale-105 group-hover:bg-leaf-100 group-hover:text-leaf-700">
                  <DynamicIcon name={item.icon} size={22} />
                </span>
                <h3 className="mt-4 font-heading text-2xl text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
