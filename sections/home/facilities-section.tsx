import Image from "next/image";

import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { facilities } from "@/data/site-data";

export const FacilitiesSection = () => {
  return (
    <section id="facilities" className="section-shell kid-bg-shell kid-bg-garden kid-scene-jungle">
      <div className="pointer-events-none absolute left-3 top-8 hidden h-16 w-20 lg:block">
        <Image src="/images/decor/butterfly.svg" alt="" fill className="object-contain opacity-85" sizes="80px" />
      </div>
      <div className="pointer-events-none absolute -right-6 bottom-8 hidden h-24 w-24 md:block">
        <Image src="/images/decor/flower-spray.svg" alt="" fill className="object-contain opacity-80" sizes="96px" />
      </div>

      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Facilities"
            title="Premium Spaces Built for Curious Young Minds"
            description="Our thoughtfully designed campus combines comfort, safety, and engaging learning zones for daily discovery."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {facilities.map((facility, index) => (
            <Reveal key={facility.title} delay={index * 0.06}>
              <article className="section-card h-full p-6">
                <div className="flex items-start gap-4">
                  <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf-100 text-leaf-700">
                    <DynamicIcon name={facility.icon} size={20} />
                  </span>
                  <div>
                    <h3 className="font-heading text-2xl text-slate-900">{facility.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{facility.description}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
