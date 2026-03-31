import { cn } from "@/utils/cn";

interface WaveDividerProps {
  className?: string;
  flip?: boolean;
}

export const WaveDivider = ({ className, flip = false }: WaveDividerProps) => (
  <div className={cn("pointer-events-none relative h-14 w-full overflow-hidden text-white", className)}>
    <svg
      className={cn("absolute left-0 top-0 h-full w-full", flip && "rotate-180")}
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0,64L48,74.7C96,85,192,107,288,128C384,149,480,171,576,170.7C672,171,768,149,864,133.3C960,117,1056,107,1152,112C1248,117,1344,139,1392,149.3L1440,160L1440,201L1392,201C1344,201,1248,201,1152,201C1056,201,960,201,864,201C768,201,672,201,576,201C480,201,384,201,288,201C192,201,96,201,48,201L0,201Z" />
    </svg>
  </div>
);
