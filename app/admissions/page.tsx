import type { Metadata } from "next";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { admissionSteps } from "@/data/site-data";
import { PageHero } from "@/sections/shared/page-hero";

export const metadata: Metadata = {
  title: "Admissions"
};

const requiredDocuments = [
  "Child birth certificate copy",
  "Recent passport-size photographs",
  "Parent identity proof",
  "Address proof",
  "Previous school records (if applicable)",
  "Medical and vaccination details"
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        badge="Admissions"
        title="Simple, Parent-Friendly Admission Process"
        description="From school visit to enrollment, our admissions team supports you at every step with complete transparency."
        image="/images/client/day-care-center-7355025_1280.jpg"
      />

      <section className="section-shell kid-bg-shell kid-bg-meadow kid-scene-learning pt-6 sm:pt-8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="Admission Journey in Four Easy Steps"
              description="We keep enrollment clear, warm, and quick so parents can focus on choosing the right preschool experience."
              align="center"
            />
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08}>
                <article className="section-card h-full p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-leaf-100 text-sm font-bold text-leaf-700">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-2xl text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-shell kid-bg-shell kid-bg-sun kid-scene-festival">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
            <Reveal>
              <div className="section-card h-full p-7">
                <h2 className="font-heading text-3xl text-slate-900">Required Documents</h2>
                <ul className="mt-5 space-y-2 text-sm text-slate-600">
                  {requiredDocuments.map((doc) => (
                    <li key={doc} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-leaf-500" />
                      {doc}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-xl bg-sun-50 px-4 py-3 text-sm text-amber-700">
                  Admission counseling and orientation sessions are scheduled weekly for enrolled families.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="section-card h-full p-7">
                <h2 className="font-heading text-3xl text-slate-900">Fee & Timings (Sample)</h2>
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-leaf-100 bg-white p-4">
                    <p className="text-sm font-semibold text-slate-900">Program Fee Structure</p>
                    <p className="mt-1 text-sm text-slate-600">Quarterly, half-yearly, and annual plans available.</p>
                  </div>
                  <div className="rounded-2xl border border-leaf-100 bg-white p-4">
                    <p className="text-sm font-semibold text-slate-900">School Timings</p>
                    <p className="mt-1 text-sm text-slate-600">Morning programs: 8:30 AM to 1:00 PM (varies by class).</p>
                  </div>
                  <div className="rounded-2xl border border-leaf-100 bg-white p-4">
                    <p className="text-sm font-semibold text-slate-900">Daycare Timings</p>
                    <p className="mt-1 text-sm text-slate-600">Extended care till 6:30 PM with guided activities.</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <LinkButton href="#enquiry" size="md">
                    Start Enquiry
                  </LinkButton>
                  <LinkButton href="/contact" variant="secondary" size="md">
                    Talk to Admissions
                  </LinkButton>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="enquiry" className="section-shell kid-bg-shell kid-bg-sky kid-scene-playful">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Book a Visit"
              title="Schedule Your Preschool Visit"
              description="Fill this form and our team will contact you to confirm visit timing and interaction details."
              align="center"
            />
          </Reveal>
          <Reveal className="mx-auto mt-10 max-w-4xl">
            <EnquiryForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
