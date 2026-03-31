import type { Metadata } from "next";
import Link from "next/link";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactItems } from "@/data/site-data";
import { PageHero } from "@/sections/shared/page-hero";

export const metadata: Metadata = {
  title: "Contact"
};

const workingHours = [
  { day: "Monday - Friday", hours: "8:30 AM - 6:30 PM" },
  { day: "Saturday", hours: "9:00 AM - 2:00 PM" },
  { day: "Sunday", hours: "Closed" }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact Us"
        title="We Would Love to Hear From You"
        description="Reach out for admissions support, class details, school visits, and parent assistance."
        image="/images/client/240_F_1079074316_wjg2U2HjOOuA5Jg6DnHwAtWN9Qf1X3uF.jpg"
      />

      <section className="section-shell kid-bg-shell kid-bg-meadow kid-scene-learning pt-6 sm:pt-8">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
            <Reveal>
              <div className="section-card p-7">
                <SectionHeading
                  eyebrow="Reach Us"
                  title="Admissions & Support"
                  description="Connect through call, email, or WhatsApp. We usually respond within one business day."
                />

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {contactItems.map((item) => (
                    <article key={item.title} className="rounded-2xl border border-leaf-100 bg-white p-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-500">
                        <DynamicIcon name={item.icon} size={18} />
                      </span>
                      <h3 className="mt-3 font-semibold text-slate-900">{item.title}</h3>
                      {item.href ? (
                        <Link href={item.href} className="mt-1 block text-sm font-semibold text-leaf-700 hover:text-leaf-800">
                          {item.value}
                        </Link>
                      ) : (
                        <p className="mt-1 text-sm font-semibold text-slate-700">{item.value}</p>
                      )}
                      <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                    </article>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl border border-leaf-100 bg-leaf-50/70 p-5">
                  <h3 className="font-heading text-2xl text-slate-900">Working Hours</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {workingHours.map((slot) => (
                      <li key={slot.day} className="flex items-center justify-between gap-4 border-b border-leaf-100 pb-2 last:border-b-0 last:pb-0">
                        <span>{slot.day}</span>
                        <span className="font-semibold text-slate-700">{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <EnquiryForm />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-shell kid-bg-shell kid-bg-sun kid-scene-festival pt-6 sm:pt-8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Campus Map"
              title="Visit Our Preschool"
              description="Runwal Garden-City, R-Gallaria Ground Floor, Thrive PreSchool. Plan your route for a school tour and parent interaction session."
              align="center"
            />
          </Reveal>
          <Reveal className="mt-9">
            <div className="section-card overflow-hidden p-3 sm:p-4">
              <div className="overflow-hidden rounded-2xl border border-leaf-100">
                <iframe
                  title="Campus Location Map"
                  src="https://maps.google.com/maps?q=Runwal%20Garden-City%2C%20R-Gallaria%20Ground%20Floor%2C%20Thrive%20PreSchool&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  className="h-[380px] w-full sm:h-[430px]"
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
