import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { safetyPoints } from "@/data/site-data";

export const SafetySection = () => {
  return (
    <section id="safety" className="section-shell kid-bg-shell kid-bg-meadow kid-scene-jungle">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Safety & Hygiene"
              title="A Secure, Clean, and Caring Preschool Environment"
              description="Child wellbeing is central to our everyday routines. We follow strict safety standards, supervised learning zones, and healthy hygiene practices."
            />
            <ul className="mt-7 space-y-3">
              {safetyPoints.map((point, index) => (
                <Reveal key={point} delay={index * 0.05}>
                  <li className="flex items-start gap-3 rounded-2xl bg-white/85 px-4 py-3 text-sm text-slate-600 shadow-card">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-leaf-600" size={18} />
                    <span>{point}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-4 shadow-soft">
              <div className="relative h-[420px] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/client/day-care-center-7355022_1280.jpg"
                  alt="Safe and clean preschool classroom"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
