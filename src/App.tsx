import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Company } from "./pages/Company";
import { CompareDetail, CompareHub } from "./pages/Compare";
import { Contact } from "./pages/Contact";
import { Customers } from "./pages/Customers";
import { Demo } from "./pages/Demo";
import { FreeTrial } from "./pages/FreeTrial";
import { Home } from "./pages/Home";
import { Integrations } from "./pages/Integrations";
import { Maturity } from "./pages/Maturity";
import { NotFound } from "./pages/NotFound";
import { Partners } from "./pages/Partners";
import { Platform } from "./pages/Platform";
import { PlatformTopic } from "./pages/PlatformTopic";
import { Pricing } from "./pages/Pricing";
import { Resources } from "./pages/Resources";
import { TrustedTruth } from "./pages/TrustedTruth";
import { UseCaseDetail, UseCases } from "./pages/UseCases";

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
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/platform/:slug" element={<PlatformTopic />} />
          <Route path="/trusted-runtime-truth" element={<TrustedTruth />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="/use-cases/:slug" element={<UseCaseDetail />} />
          <Route path="/solutions" element={<Navigate to="/use-cases" replace />} />
          <Route path="/solutions/*" element={<Navigate to="/use-cases" replace />} />
          <Route path="/integrations/all-integrations" element={<Integrations />} />
          <Route path="/integrations" element={<RedirectWithQuery to="/integrations/all-integrations" />} />
          <Route path="/compare" element={<CompareHub />} />
          <Route path="/compare/:slug" element={<CompareDetail />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/case-studies" element={<Navigate to="/customers" replace />} />
          <Route path="/pricing-plans" element={<Pricing />} />
          <Route path="/pricing" element={<RedirectWithQuery to="/pricing-plans" />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/company" element={<Company />} />
          <Route path="/why-virima" element={<Navigate to="/company#why" replace />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/free-trial" element={<FreeTrial />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/maturity" element={<Maturity />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
