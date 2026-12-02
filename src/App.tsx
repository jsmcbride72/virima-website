import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Customers } from "./pages/Customers";
import { Demo } from "./pages/Demo";
import { FreeTrial } from "./pages/FreeTrial";
import { Home } from "./pages/Home";
import { Maturity } from "./pages/Maturity";
import { NotFound } from "./pages/NotFound";
import { Platform } from "./pages/Platform";
import { Pricing } from "./pages/Pricing";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/case-studies" element={<Navigate to="/customers" replace />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/free-trial" element={<FreeTrial />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/maturity" element={<Maturity />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
