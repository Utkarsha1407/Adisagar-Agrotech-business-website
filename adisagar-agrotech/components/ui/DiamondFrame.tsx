import Image from "next/image";
import { cn } from "@/lib/utils";

export function DiamondFrame({
  src,
  alt,
  className,
  priority,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute -inset-3 -z-10 hidden sm:block">
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
          <rect
            x="50"
            y="2"
            width="68"
            height="68"
            transform="rotate(45 50 50)"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.6"
          />
        </svg>
      </div>
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 40vw, 90vw"}
          className="object-cover"
        />
      </div>
    </div>
  );
}
