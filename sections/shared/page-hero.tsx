import Image from "next/image";

import { Container } from "@/components/ui/container";

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
  image: string;
}

export const PageHero = ({ badge, title, description, image }: PageHeroProps) => {
  return (
    <section className="section-shell kid-bg-shell kid-bg-sky kid-scene-playful pb-10 pt-8 sm:pb-14 sm:pt-12">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/70 shadow-soft">
          <Image src={image} alt={title} fill priority className="object-cover object-center" sizes="100vw" quality={94} />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/55 to-slate-900/28 md:from-slate-950/64 md:via-slate-900/38 md:to-slate-900/16" />
          <div className="absolute inset-0 bg-hero-glow" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-leaf-900/20 to-transparent" />

          <div className="relative px-6 py-14 sm:px-10 sm:py-20 lg:px-14">
            <span className="sun-chip">{badge}</span>
            <h1 className="mt-4 max-w-4xl font-heading text-4xl leading-[1.08] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.36)] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.34)] sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
