import Image from "next/image";

import { StickerSceneKey, stickerScenes } from "@/data/sticker-scenes";
import { cn } from "@/utils/cn";

interface StickerBackgroundProps {
  scene: StickerSceneKey;
  className?: string;
}

export const StickerBackground = ({ scene, className }: StickerBackgroundProps) => {
  const stickers = stickerScenes[scene];

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden z-0", className)}>
      {stickers.map((sticker, index) => (
        <span
          key={`${scene}-${sticker.src}-${index}`}
          className={cn("absolute select-none", sticker.position, sticker.hideOnMobile && "hidden sm:block")}
          style={{ width: sticker.size, opacity: sticker.opacity }}
        >
          <span
            className="block"
            style={{
              animation: `${index % 2 === 0 ? "decorFloat" : "decorDrift"} ${8.8 + index * 1.4}s ease-in-out ${
                index * 0.45
              }s infinite`
            }}
          >
            <Image src={sticker.src} alt="" width={sticker.size} height={sticker.size} className="h-auto w-full" />
          </span>
        </span>
      ))}
    </div>
  );
};
