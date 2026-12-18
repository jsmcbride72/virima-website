import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Integrations } from "./pages/Integrations";
import { Pricing } from "./pages/Pricing";
import { StyleGuide } from "./pages/StyleGuide";

function RedirectWithQuery({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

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
        <Route path="/style-guide" element={<StyleGuide />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/pricing-plans" element={<Pricing />} />
          <Route path="/pricing" element={<RedirectWithQuery to="/pricing-plans" />} />
          <Route path="/plans" element={<RedirectWithQuery to="/pricing-plans" />} />
          <Route path="/integrations/all-integrations" element={<Integrations />} />
          <Route path="/integrations/integrations" element={<RedirectWithQuery to="/integrations/all-integrations" />} />
          <Route path="/integrations" element={<RedirectWithQuery to="/integrations/all-integrations" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
