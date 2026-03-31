import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export const AdmissionCTASection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-sun kid-scene-festival pt-8">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-leaf-100 bg-gradient-to-r from-leaf-600 via-leaf-500 to-sky-500 px-6 py-10 text-white shadow-soft sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -left-16 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-sun-200/20 blur-3xl" />
            <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[1.4fr_auto]">
              <div>
                <span className="inline-flex rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-wide">
                  Admission Open 2026-27
                </span>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl">Give Your Child a Joyful and Confident Start</h2>
                <p className="mt-3 max-w-2xl text-sm text-white/90 sm:text-base">
                  Book a guided campus visit to explore classrooms, meet our teachers, and choose the right program for
                  your child.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <LinkButton href="/admissions#enquiry" variant="secondary" size="lg">
                  Book a Visit
                </LinkButton>
                <LinkButton href="/contact" variant="ghost" size="lg">
                  Contact Admissions
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
