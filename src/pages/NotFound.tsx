import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start px-4 py-20">
      <Seo title="Page not found | Virima" description="That page is not on the Virima site." />
      <p className="kicker">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">That page is not here.</h1>
      <p className="mt-3 text-ink-500">The map still is. Start from the homepage or go straight to a first-map request.</p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <Link to="/" className="btn-primary">
          Homepage
        </Link>
        <Link to="/free-trial" className="btn-line">
          60-minute first map
        </Link>
      </div>
    </div>
  );
}
