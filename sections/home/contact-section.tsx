import Link from "next/link";

import { Container } from "@/components/ui/container";
import { DynamicIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactItems } from "@/data/site-data";

export const ContactSection = () => {
  return (
    <section id="contact" className="section-shell kid-bg-shell kid-bg-sky kid-scene-playful">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch With Our Admissions Team"
            description="Visit us, call us, or connect on WhatsApp. We are happy to help you find the right program."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {contactItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="section-card h-full p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-500">
                  <DynamicIcon name={item.icon} size={20} />
                </span>
                <h3 className="mt-4 font-heading text-xl text-slate-900">{item.title}</h3>
                {item.href ? (
                  <Link href={item.href} className="mt-2 block text-sm font-semibold text-leaf-700 hover:text-leaf-800">
                    {item.value}
                  </Link>
                ) : (
                  <p className="mt-2 text-sm font-semibold text-slate-700">{item.value}</p>
                )}
                <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
