import { cn } from "@/utils/cn";

interface BrandMarkProps {
  className?: string;
}

export const BrandMark = ({ className }: BrandMarkProps) => {
  return (
    <div className={cn("relative leading-none", className)}>
      <span
        className="block bg-gradient-to-b from-[#c2ea7a] to-[#a7d95d] bg-clip-text font-heading text-[2.35rem] tracking-tight text-transparent sm:text-[2.95rem]"
        style={{
          WebkitTextStroke: "1.6px #7dd3fc",
          paintOrder: "stroke fill",
          textShadow: "0 8px 20px rgba(125, 211, 252, 0.36)"
        }}
      >
        Thrive
      </span>
      <span className="mt-1 block pl-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.28em] text-sky-600 sm:text-[0.78rem]">
        Pre-School
      </span>
      <span className="mt-1.5 block h-1.5 w-24 rounded-full bg-gradient-to-r from-[#a7d95d] via-[#7dd3fc] to-[#a7d95d] shadow-[0_6px_14px_rgba(125,211,252,0.36)] sm:w-28" />
      <span className="pointer-events-none absolute -right-2 top-1 hidden h-2.5 w-2.5 rounded-full bg-[#7dd3fc] shadow-[0_0_0_4px_rgba(125,211,252,0.2)] sm:block" />
      <span className="pointer-events-none absolute -left-2 top-7 hidden h-2 w-2 rounded-full bg-[#a7d95d] shadow-[0_0_0_4px_rgba(167,217,93,0.22)] sm:block" />
    </div>
  );
};
