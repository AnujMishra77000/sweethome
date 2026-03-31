"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/utils/cn";

const stickerPool = [
  "6518439.png",
  "4497826.png",
  "6171969.png",
  "4433178.png",
  "10775373.png",
  "10943938.png",
  "4481014.png",
  "6032446.png",
  "6423108.png",
  "6645743.png",
  "7286635.png",
  "7603200.png",
  "7603391.png",
  "8644368.png",
  "11020649.png",
  "4433265.png",
  "6426761.png",
  "7186745.png",
  "7603418.png",
  "10775349.png",
  "4433227.png",
  "7745974.png",
  "7152297.png",
  "10684967.png",
  "11618110.png",
  "6029004.png",
  "7745968.png",
  "8165613.png",
  "11020658.png",
  "7603435.png",
  "10757422.png",
  "6578851.png",
  "7746009.png",
  "14287634.png",
  "11565158.png",
  "7648675.png",
  "4383847.png",
  "10776976.png",
  "11191743.png",
  "6143084.png",
  "7745995.png",
  "7107868.png",
  "4193367.png",
  "10252209.png"
] as const;

const edgeColumns = [2, 6, 11, 16, 84, 89, 94, 97] as const;
const midColumnsDesktop = [23, 31, 69, 77] as const;
const compactPaths = new Set(["/programs", "/admissions", "/gallery", "/contact"]);

interface StickerInstance {
  src: string;
  top: number;
  left: number;
  size: number;
  opacity: number;
  desktopOnly: boolean;
  duration: number;
  delay: number;
  animation: "globalStickerFloatA" | "globalStickerFloatB";
}

const buildInstances = (count: number): StickerInstance[] => {
  return Array.from({ length: count }).map((_, index) => {
    const source = stickerPool[index % stickerPool.length];
    const edgePick = edgeColumns[index % edgeColumns.length];
    const desktopMidPick = midColumnsDesktop[index % midColumnsDesktop.length];
    const isDesktopOnly = index > 11;

    const left = isDesktopOnly && index % 3 === 0 ? desktopMidPick : edgePick;
    const top = ((index * 11 + 7) % 96) + 2;

    return {
      src: `/images/stickers/${source}`,
      top,
      left,
      size: 54 + ((index * 3) % 16),
      opacity: 0.9 + ((index % 4) * 0.02),
      desktopOnly: isDesktopOnly,
      duration: 7.6 + ((index * 0.49) % 4.9),
      delay: (index % 9) * 0.31,
      animation: index % 2 === 0 ? "globalStickerFloatA" : "globalStickerFloatB"
    };
  });
};

const stickers = buildInstances(56);

const getCountByHeight = (height: number) => {
  if (height < 900) return 10;
  if (height < 1250) return 12;
  if (height < 1700) return 16;
  if (height < 2400) return 22;
  if (height < 3200) return 28;
  return 36;
};

const hashPath = (value: string) => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 9973;
  }
  return hash;
};

export const GlobalFloatingStickers = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [visibleCount, setVisibleCount] = useState(18);

  const pathSeed = useMemo(() => hashPath(pathname || "/"), [pathname]);

  useEffect(() => {
    const updateDensity = () => {
      const topOffset = isHome ? window.innerHeight * 1.12 : 120;
      const fullHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      const drawableHeight = Math.max(fullHeight - topOffset, window.innerHeight * 0.45);

      let nextCount = getCountByHeight(drawableHeight);
      if (compactPaths.has(pathname || "")) {
        nextCount = Math.min(nextCount, 12);
      }

      setVisibleCount(Math.max(8, Math.min(nextCount, stickers.length)));
    };

    updateDensity();
    const timerFast = window.setTimeout(updateDensity, 220);
    const timerSlow = window.setTimeout(updateDensity, 950);

    window.addEventListener("resize", updateDensity);
    return () => {
      window.clearTimeout(timerFast);
      window.clearTimeout(timerSlow);
      window.removeEventListener("resize", updateDensity);
    };
  }, [isHome, pathname]);

  const visibleStickers = useMemo(
    () =>
      Array.from({ length: visibleCount }, (_, index) => {
        const mappedIndex = (pathSeed + index * 7) % stickers.length;
        return stickers[mappedIndex];
      }),
    [pathSeed, visibleCount]
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] overflow-hidden [--global-sticker-scale:1] lg:[--global-sticker-scale:1.35]"
      style={{ top: isHome ? "112vh" : "7.5rem" }}
    >
      {visibleStickers.map((item, index) => (
        <span
          key={`${item.src}-${index}`}
          className={cn("absolute select-none", item.desktopOnly && "hidden lg:block")}
          style={{
            top: `${item.top}%`,
            left: `${item.left}%`,
            width: `calc(${item.size}px * var(--global-sticker-scale))`,
            opacity: item.opacity
          }}
        >
          <span
            className="block will-change-transform"
            style={{ animation: `${item.animation} ${item.duration}s ease-in-out ${item.delay}s infinite` }}
          >
            <Image
              src={item.src}
              alt=""
              width={item.size}
              height={item.size}
              className="h-auto w-full drop-shadow-[0_8px_14px_rgba(15,23,42,0.32)]"
            />
          </span>
        </span>
      ))}
    </div>
  );
};
