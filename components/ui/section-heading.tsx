import { PropsWithChildren } from "react";

import { cn } from "@/utils/cn";

interface SectionHeadingProps extends PropsWithChildren {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  children
}: SectionHeadingProps) => (
  <div className={cn("max-w-[50rem]", align === "center" && "mx-auto text-center", className)}>
    {eyebrow ? (
      <span className="inline-flex rounded-full bg-sun-100 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf-700 sm:text-xs">
        {eyebrow}
      </span>
    ) : null}
    <h2 className="mt-4 font-heading text-3xl leading-[1.05] tracking-[-0.02em] text-slate-900 sm:text-4xl lg:text-5xl">
      {title}
    </h2>
    {description ? (
      <p className="mt-4 max-w-[44rem] text-[15px] leading-relaxed text-slate-600 sm:text-[1.02rem]">
        {description}
      </p>
    ) : null}
    {children}
  </div>
);
