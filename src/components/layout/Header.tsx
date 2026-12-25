import { BrandLogo } from "./BrandLogo";
import { Navigation } from "./Navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background text-text">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-background focus:p-3">
        Skip to content
      </a>
      <div className="site-container flex h-(--header-height) items-center justify-between">
        <BrandLogo className="w-40 shrink-0 lg:w-[17%]" preload />
        <Navigation />
      </div>
    </header>
  );
}
