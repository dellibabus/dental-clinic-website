import Image from "next/image";
import { site } from "@/config/site";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <h1 className="w-full max-w-sm">
        <Image
          src={site.logo}
          alt={site.name}
          width={1536}
          height={1024}
          sizes="(max-width: 432px) 90vw, 384px"
          className="h-auto w-full"
          preload
        />
      </h1>
    </main>
  );
}
