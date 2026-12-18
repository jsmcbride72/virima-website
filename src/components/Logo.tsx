import { Link } from "react-router-dom";
import { useTheme } from "./theme";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { theme } = useTheme();
  const light = tone === "light" || theme === "dark";
  return (
    <Link to="/" className="inline-flex min-h-11 items-center rounded-lg" aria-label="Virima home">
      <img
        src={light ? "/assets/logos/virima-footer.svg" : "/assets/logos/virima-header.svg"}
        alt=""
        width={light ? 216 : 160}
        height={light ? 32 : 25}
        className={light ? "h-8 w-auto" : "h-7 w-auto sm:h-8"}
      />
    </Link>
  );
}
