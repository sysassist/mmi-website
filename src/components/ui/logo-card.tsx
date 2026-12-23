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
        "flex h-28 w-52 shrink-0 items-center justify-center rounded-[8px] border border-navy/10 bg-white px-6 py-4 shadow-xs transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md sm:h-32 sm:w-56",
        className,
      )}
    >
      <div className="relative h-full w-full">
        <Image
          src={logo}
          alt={name}
          fill
          sizes="(max-width: 640px) 208px, 224px"
          className="object-contain"
        />
      </div>
    </div>
  );
}
