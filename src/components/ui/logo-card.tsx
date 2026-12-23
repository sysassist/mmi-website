import Image from "next/image";
import { cn } from "@/lib/utils";

export interface LogoCardProps {
  name: string;
  logo: string;
  className?: string;
}

/** White logo card preserving original brand colors and proportions. */
export function LogoCard({ name, logo, className }: LogoCardProps) {
  return (
    <div
      className={cn(
        "flex h-24 w-44 shrink-0 items-center justify-center rounded-[8px] border border-navy/10 bg-white px-5 py-4 shadow-xs transition-shadow hover:shadow-md",
        className,
      )}
    >
      <div className="relative h-full w-full">
        <Image
          src={logo}
          alt={name}
          fill
          sizes="176px"
          className="object-contain"
        />
      </div>
    </div>
  );
}
