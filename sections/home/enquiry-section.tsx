import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const EnquirySection = () => {
  return (
    <section id="enquiry" className="section-shell kid-bg-shell kid-bg-sky kid-scene-learning">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Book a Visit"
            title="Start Your Admission Journey"
            description="Share your details and preferred date. Our admissions team will schedule your school tour and consultation."
            align="center"
          />
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-4xl">
          <EnquiryForm />
        </Reveal>
      </Container>
    </section>
  );
};
