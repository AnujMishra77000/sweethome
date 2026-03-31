import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryItems } from "@/data/site-data";
import { GalleryGrid } from "@/sections/shared/gallery-grid";
import { PageHero } from "@/sections/shared/page-hero";

export const metadata: Metadata = {
  title: "Gallery"
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        badge="Photo Gallery"
        title="Moments of Learning, Laughter, and Growth"
        description="Browse life at Little Canopy through classroom stories, outdoor exploration, celebrations, and creative projects."
        image="/images/hero/hero-05-jungle-cartoon.jpg"
      />

      <section className="section-shell kid-bg-shell kid-bg-meadow kid-scene-playful pt-6 sm:pt-8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Moments"
              title="Explore by Category"
              description="Use filters to view classroom activities, outdoor learning, events, and art projects. Click any image to preview."
              align="center"
            />
          </Reveal>
          <Reveal className="mt-9">
            <GalleryGrid items={galleryItems} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
