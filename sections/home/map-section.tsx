import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const MapSection = () => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-garden kid-scene-jungle pt-8">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Location"
            title="Find Our Campus"
            description="Conveniently located in a family-friendly neighborhood with easy access by road."
            align="center"
          />
        </Reveal>

        <Reveal className="mt-10">
          <div className="section-card overflow-hidden p-3 sm:p-4">
            <div className="overflow-hidden rounded-2xl border border-leaf-100">
              <iframe
                title="Little Canopy Preschool Location"
                src="https://maps.google.com/maps?q=Runwal%20Garden%20City%20R-gallaria%2C%20Domivli%20East%20Thane%20421204&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="h-[380px] w-full sm:h-[430px]"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
