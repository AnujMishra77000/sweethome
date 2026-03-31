"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { type GalleryItem } from "@/types/site";
import { cn } from "@/utils/cn";

type Category = GalleryItem["category"] | "All";

interface GalleryGridProps {
  items: GalleryItem[];
}

export const GalleryGrid = ({ items }: GalleryGridProps) => {
  const categories = useMemo<Category[]>(() => ["All", "Classroom", "Outdoor", "Events", "Art"], []);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [preview, setPreview] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(
    () => (activeCategory === "All" ? items : items.filter((item) => item.category === activeCategory)),
    [activeCategory, items]
  );

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              activeCategory === category
                ? "bg-leaf-600 text-white"
                : "bg-white text-slate-600 shadow-card hover:bg-leaf-50 hover:text-leaf-700"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visibleItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.04} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setPreview(item)}
              className="section-card group w-full overflow-hidden p-1 text-left"
            >
              <div className="relative h-64 overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-white/80">{item.category}</p>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {preview ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
          >
            <motion.div
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white p-2 shadow-soft"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 text-white"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
              <div className="relative h-[65vh] max-h-[620px] overflow-hidden rounded-2xl">
                <Image src={preview.image} alt={preview.title} fill className="object-cover" sizes="90vw" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/75 to-transparent px-6 py-6 text-white">
                  <p className="text-lg font-semibold">{preview.title}</p>
                  <p className="text-sm text-white/80">{preview.category}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
