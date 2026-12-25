import Image from "next/image";
import { site } from "@/config/site";

export function BrandLogo({ className, preload = false }: { className: string; preload?: boolean }) {
  return (
    <a href="#home" className={className}>
      <span className="relative block aspect-[3.2] overflow-hidden">
        <Image
          src={site.logo}
          alt={`${site.name} home`}
          width={1536}
          height={1024}
          sizes="(min-width: 1024px) 225px, 176px"
          preload={preload}
          className="absolute top-1/2 left-1/2 h-auto w-[109%] max-w-none -translate-x-1/2 -translate-y-[47%]"
        />
      </span>
    </a>
  );
}
