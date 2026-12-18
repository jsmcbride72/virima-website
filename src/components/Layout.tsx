import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { RevealOnScroll } from "./Reveal";

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[130] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-base focus:font-semibold"
      >
        Skip to content
      </a>
      <Header />
      <RevealOnScroll />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
