export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface ValueCard {
  title: string;
  description: string;
  icon: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: string;
}

export interface ProgramCard {
  id: string;
  title: string;
  ageGroup: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface ActivityCard {
  title: string;
  description: string;
  image: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Classroom" | "Outdoor" | "Events" | "Art";
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  parent: string;
  relation: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactItem {
  title: string;
  value: string;
  detail: string;
  icon: string;
  href?: string;
}
