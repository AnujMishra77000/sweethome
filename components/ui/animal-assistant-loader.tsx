"use client";

import dynamic from "next/dynamic";

const AnimalAssistant = dynamic(
  () => import("@/components/ui/animal-assistant").then((module) => module.AnimalAssistant),
  { ssr: false }
);

export const AnimalAssistantLoader = () => {
  return <AnimalAssistant />;
};
