import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { dailyRhythmSteps } from "@/data/site-data";
import { cn } from "@/utils/cn";

const cardBackgrounds = [
  "linear-gradient(155deg, rgba(255, 247, 214, 0.96), rgba(255, 235, 196, 0.88))",
  "linear-gradient(155deg, rgba(231, 255, 228, 0.96), rgba(209, 249, 202, 0.88))",
  "linear-gradient(155deg, rgba(229, 246, 255, 0.96), rgba(207, 237, 255, 0.9))",
  "linear-gradient(155deg, rgba(255, 236, 218, 0.96), rgba(255, 222, 204, 0.9))",
  "linear-gradient(155deg, rgba(241, 236, 255, 0.96), rgba(226, 219, 255, 0.9))",
  "linear-gradient(155deg, rgba(255, 236, 242, 0.96), rgba(255, 220, 230, 0.9))"
] as const;

const iconPills = [
  "bg-amber-100 text-amber-700",
  "bg-leaf-100 text-leaf-700",
  "bg-sky-100 text-sky-700",
  "bg-peach-100 text-orange-700",
  "bg-violet-100 text-violet-700",
  "bg-pink-100 text-pink-700"
] as const;

const stepPills = [
  "bg-amber-100 text-amber-700",
  "bg-leaf-100 text-leaf-700",
  "bg-sky-100 text-sky-700",
  "bg-peach-100 text-orange-700",
  "bg-violet-100 text-violet-700",
  "bg-pink-100 text-pink-700"
] as const;

export const DailyRhythmSection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-garden kid-scene-learning">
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
                <article
                  className="section-card grid gap-4 p-5 sm:p-6 md:grid-cols-[auto_1fr_auto] md:items-center"
                  style={{ background: cardBackgrounds[index % cardBackgrounds.length] }}
                >
                  <div className="flex items-center gap-3 md:min-w-[145px]">
                    <span
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-2xl",
                        iconPills[index % iconPills.length]
                      )}
                    >
                      <DynamicIcon name={step.icon} size={20} />
                    </span>
                    <p className="text-sm font-bold tracking-wide text-slate-700">{step.time}</p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl text-slate-900">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>

                  <span
                    className={cn(
                      "justify-self-start rounded-full px-3 py-1 text-xs font-semibold md:justify-self-end",
                      stepPills[index % stepPills.length]
                    )}
                  >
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
