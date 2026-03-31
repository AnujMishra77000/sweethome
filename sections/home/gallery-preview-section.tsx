import Image from "next/image";

import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryItems } from "@/data/site-data";

export const GalleryPreviewSection = () => {
  return (
    <section id="gallery" className="section-shell kid-bg-shell kid-bg-meadow kid-scene-playful">
      <div className="pointer-events-none absolute -right-3 top-16 hidden h-24 w-36 xl:block">
        <Image
          src="/images/hero/hero-05-jungle-cartoon.jpg"
          alt=""
          fill
          className="rounded-2xl object-cover opacity-90 shadow-soft"
          sizes="144px"
        />
      </div>

      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Peek Into Daily Preschool Moments"
            description="Explore snapshots of learning circles, nature play, celebrations, and creative activities."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.slice(0, 8).map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="section-card group relative overflow-hidden p-1">
                <div className="relative h-52 overflow-hidden rounded-2xl sm:h-56 lg:h-48 xl:h-56">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/5 to-transparent opacity-90" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/80">{item.category}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex justify-center">
          <LinkButton href="/gallery" variant="secondary" size="lg">
            View Full Gallery
          </LinkButton>
        </Reveal>
      </Container>
    </section>
  );
};
