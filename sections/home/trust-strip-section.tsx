import { BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { trustHighlights } from "@/data/site-data";

const assuranceItems = [
  {
    title: "Safe Campus",
    description: "CCTV supervision, secure pickup, trained staff",
    icon: ShieldCheck
  },
  {
    title: "Transparent Updates",
    description: "Regular communication with families",
    icon: BadgeCheck
  },
  {
    title: "Joyful Curriculum",
    description: "Play + creativity + school readiness",
    icon: Sparkles
  }
] as const;

export const TrustStripSection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-sun kid-scene-festival pb-10 pt-8 sm:pb-12 sm:pt-10">
      <Container>
        <Reveal>
          <div className="section-card rounded-[2rem] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
            <div className="grid gap-4 border-b border-leaf-100/80 pb-6 sm:grid-cols-2 xl:grid-cols-4">
              {trustHighlights.map((item) => (
                <article key={item.label} className="rounded-2xl bg-white/82 px-4 py-4 shadow-card">
                  <p className="font-heading text-3xl text-slate-900 sm:text-4xl">{item.value}</p>
                  <p className="mt-1 text-sm font-semibold text-leaf-700">{item.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {assuranceItems.map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-2xl bg-white/76 px-4 py-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-leaf-100 text-leaf-700">
                    <item.icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
