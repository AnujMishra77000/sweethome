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
            description="Runwal Garden-City, R-Gallaria Ground Floor, Thrive PreSchool. Easy access by road with secure drop-off zones."
            align="center"
          />
        </Reveal>

        <Reveal className="mt-10">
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
  );
};
