import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Integrations } from "./pages/Integrations";
import { Platform } from "./pages/Platform";
import { PlatformTopic } from "./pages/PlatformTopic";
import { Pricing } from "./pages/Pricing";
import { TrustedTruth } from "./pages/TrustedTruth";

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

const PLATFORM_ALIASES: { from: string; to: string }[] = [
  { from: "/features/it-discovery", to: "/platform/discovery" },
  { from: "/it-discovery", to: "/platform/discovery" },
  { from: "/features/cmdb", to: "/platform/cmdb" },
  { from: "/cmdb", to: "/platform/cmdb" },
  { from: "/features/service-mapping", to: "/platform/vivid" },
  { from: "/vivid-service-mapping", to: "/platform/vivid" },
  { from: "/features/vivid-service-mapping", to: "/platform/vivid" },
  { from: "/features/itam", to: "/platform/itam" },
  { from: "/it-asset-management", to: "/platform/itam" },
  { from: "/features/itom", to: "/platform/itom" },
  { from: "/it-operations-management", to: "/platform/itom" },
  { from: "/features/cybersecurity-asset-management", to: "/platform/security" },
  { from: "/features/cybersecurity-asset-management-software", to: "/platform/security" },
  { from: "/cybersecurity-asset-management", to: "/platform/security" },
  { from: "/features/itsm", to: "/platform/itsm" },
  { from: "/msp", to: "/platform/msp" },
];

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/pricing-plans" element={<Pricing />} />
          <Route path="/pricing" element={<RedirectWithQuery to="/pricing-plans" />} />
          <Route path="/plans" element={<RedirectWithQuery to="/pricing-plans" />} />
          <Route path="/integrations/all-integrations" element={<Integrations />} />
          <Route path="/integrations/integrations" element={<RedirectWithQuery to="/integrations/all-integrations" />} />
          <Route path="/integrations" element={<RedirectWithQuery to="/integrations/all-integrations" />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/trusted-runtime-truth" element={<TrustedTruth />} />
          <Route path="/platform/:slug" element={<PlatformTopic />} />
          {PLATFORM_ALIASES.map((alias) => (
            <Route key={alias.from} path={alias.from} element={<RedirectWithQuery to={alias.to} />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
