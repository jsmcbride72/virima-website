export const INSTALL_CMD =
  "npx shadcn@latest add button badge card navigation-menu collapsible tabs table input switch sheet tooltip separator";

export const COMPONENTS_JSON = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/styles/virima-shadcn-tokens.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}`;

export const CSS_ROOT = `:root {
  color-scheme: light;
  --background: 210 22% 96%;
  --foreground: 215 63% 7%;
  --card: 0 0% 100%;
  --card-foreground: 215 63% 7%;
  --popover: 0 0% 100%;
  --popover-foreground: 215 63% 7%;
  --primary: 142 72% 29%;
  --primary-foreground: 0 0% 100%;
  --secondary: 210 31% 95%;
  --secondary-foreground: 215 63% 7%;
  --muted: 210 31% 95%;
  --muted-foreground: 212 24% 32%;
  --accent: 143 53% 94%;
  --accent-foreground: 143 73% 24%;
  --destructive: 0 74% 42%;
  --destructive-foreground: 0 0% 100%;
  --border: 212 29% 91%;
  --input: 212 29% 91%;
  --ring: 215 63% 7%;
  --radius: 1rem;
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --ease-virima: cubic-bezier(0.22, 1, 0.36, 1);
  --shadow-card: 0 1px 2px rgba(7, 17, 31, 0.04), 0 10px 28px rgba(7, 17, 31, 0.05);
  --primary-gradient: linear-gradient(102deg, #064e3b 0%, #116b34 58%, #15803d 100%);
}`;

export const CSS_DARK = `.dark {
  color-scheme: dark;
  --background: 211 60% 7%;
  --foreground: 210 57% 97%;
  --card: 212 52% 14%;
  --card-foreground: 210 57% 97%;
  --popover: 206 51% 18%;
  --popover-foreground: 210 57% 97%;
  --primary: 163 94% 24%;
  --primary-foreground: 0 0% 100%;
  --secondary: 211 53% 11%;
  --secondary-foreground: 210 57% 97%;
  --muted: 206 51% 18%;
  --muted-foreground: 210 24% 59%;
  /* Dark pine-soft surfaces use hsl(160 84% 39% / 0.16). */
  --accent: 160 84% 39%;
  --accent-foreground: 156 72% 67%;
  --destructive: 0 74% 42%;
  --destructive-foreground: 0 0% 100%;
  --border: 203 60% 74%;
  --input: 203 60% 74%;
  --ring: 158 64% 52%;
  --shadow-card: 0 1px 0 rgba(148, 198, 228, 0.05), 0 16px 36px rgba(0, 0, 0, 0.32);
  --primary-gradient: linear-gradient(102deg, #065f46 0%, #059669 64%, #10b981 100%);
}`;

export const THEME_SCRIPT = `<script>
  (function () {
    try {
      if (localStorage.getItem("virima-theme") === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        document.documentElement.classList.add("dark");
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", "#07111C");
      }
    } catch (e) {}
  })();
</script>`;

const CSS_BASE = `@layer base {
  * {
    border-color: hsl(var(--border));
  }

  body {
    background: hsl(var(--background));
    color: hsl(var(--foreground));
    font-family: var(--font-sans);
  }
}

/* Dark borders in src/index.css are rgba(148, 198, 228, 0.14).
   Keep --border as solid HSL and apply the alpha at use:
   border-color: hsl(var(--border) / 0.14); */
`;

export const CSS_FILE = `/* virima-shadcn-tokens.css
   Virima semantic tokens for shadcn/ui.
   Hex sources: tailwind.config.cjs and src/index.css.
   Prepared by Scott McBride Design.
*/

${CSS_ROOT}

${CSS_DARK}

${CSS_BASE}
`;

export const BUTTON_CODE = `import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold leading-tight transition-[transform,box-shadow,background-color,border-color,color] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] disabled:cursor-not-allowed disabled:opacity-[0.45] active:not-disabled:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-[hsl(143_73%_24%)]",
        dark: "border border-white/30 bg-white/5 text-white hover:bg-white/10",
        outline: "border border-border bg-card text-foreground hover:bg-muted",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        promo: "w-full bg-[image:var(--primary-gradient)] text-white shadow-[0_12px_24px_rgba(21,128,61,0.28)] hover:-translate-y-0.5 sm:w-auto",
      },
      size: {
        sm: "min-h-9 px-3 text-sm",
        default: "min-h-11 px-4 text-sm",
        lg: "min-h-11 px-5 py-3 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({ className, variant, size, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}`;

export const BADGE_CODE = `import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex max-w-full items-center gap-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-[0.06em]",
  {
    variants: {
      variant: {
        live: "border border-[rgba(4,120,87,0.22)] bg-white/70 px-2.5 py-1 text-[#065F46]",
        gold: "border border-[rgba(180,83,9,0.28)] bg-[linear-gradient(180deg,#FDE68A_0%,#F59E0B_100%)] px-2.5 py-1 text-[#78350F] shadow-[0_6px_14px_rgba(217,119,6,0.18)]",
        save: "bg-[linear-gradient(180deg,#22C55E_0%,#15803D_100%)] px-2 py-0.5 text-white shadow-[0_6px_14px_rgba(21,128,61,0.28)]",
        filter: "min-h-11 border border-slate-300/80 bg-white px-3.5 text-sm font-semibold normal-case tracking-normal text-[#24384C]",
      },
    },
    defaultVariants: { variant: "live" },
  },
);

export function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}`;

export const CARD_CODE = `import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "rounded-2xl border border-border bg-card text-card-foreground shadow-[var(--shadow-card)]",
        className,
      )}
      {...props}
    />
  );
}

export function RiseCard({ className, ...props }: React.ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "rise-card rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]",
        className,
      )}
      {...props}
    />
  );
}`;

export const BANNER_CODE = `import { useState } from "react";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";

const STORAGE_KEY = "virima-pro-banner";

export function BusinessProOffer() {
  const [open, setOpen] = useState(() => localStorage.getItem(STORAGE_KEY) !== "closed");

  const setBanner = (next: boolean) => {
    setOpen(next);
    localStorage.setItem(STORAGE_KEY, next ? "open" : "closed");
  };

  return (
    <section aria-label="Business Pro Edition offer" className="pro-offer">
      <Collapsible open={open} onOpenChange={setBanner}>
        <CollapsibleContent className="offer-fold data-[state=open]:is-open">
          <button type="button" aria-expanded={open} onClick={() => setBanner(false)}>
            Hide offer
          </button>
        </CollapsibleContent>
      </Collapsible>
      <div className={open ? "hidden" : "pro-slim"}>
        <button type="button" aria-expanded={false} onClick={() => setBanner(true)}>
          Show offer
        </button>
      </div>
    </section>
  );
}`;

export const NAV_CODE = `import { NavigationMenu, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger, NavigationMenuContent } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV = ["Platform", "Solutions", "Integrations", "Compare", "Pricing", "Resources", "Company", "Partners"];

export function SiteNav() {
  return (
    <header className="sticky top-0 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto hidden h-9 max-w-7xl items-center justify-end gap-4 px-4 xl:flex">
        <a href="https://virima.com">Customer Sign-In</a>
        <a href="https://virima.com">Partner Portal</a>
        <a href="https://virima.com">Support</a>
        <ThemeToggle />
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4">
        <NavigationMenu className="hidden xl:flex">
          <NavigationMenuList>
            {NAV.map((label) => (
              <NavigationMenuItem key={label}>
                <NavigationMenuTrigger className="rounded-full px-2.5 py-1.5 text-[13px] font-semibold">
                  {label}
                </NavigationMenuTrigger>
                <NavigationMenuContent />
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <Button className="ml-auto hidden xl:inline-flex">Schedule Demo</Button>
        <Sheet>
          <SheetTrigger className="ml-auto xl:hidden" aria-expanded={undefined}>
            Menu
          </SheetTrigger>
          <SheetContent side="top">Mobile drawer</SheetContent>
        </Sheet>
      </div>
    </header>
  );
}`;

export const PRICING_CODE = `import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, Minus } from "lucide-react";

export function BusinessProCard() {
  return (
    <Card className="rounded-3xl border-2 border-primary p-6">
      <Badge variant="live">Business Pro</Badge>
      <p className="mt-4 text-5xl font-semibold tracking-tight">
        $395 <s className="text-lg text-muted-foreground">$458</s>
        <span className="text-lg font-medium text-muted-foreground">/mo</span>
      </p>
      <Button className="mt-6 w-full">Get started</Button>
    </Card>
  );
}

export function ComparisonRow({ feature, pro, enterprise }: { feature: string; pro: string; enterprise: string }) {
  const mark = (value: string) => (value === "yes" ? <Check /> : value === "no" ? <Minus /> : value);
  return (
    <TableRow className="compare-row">
      <TableCell>{feature}</TableCell>
      <TableCell>{mark(pro)}</TableCell>
      <TableCell>{mark(enterprise)}</TableCell>
    </TableRow>
  );
}`;

export const INTEGRATION_CODE = `import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function IntegrationCard({ name, category, src }: { name: string; category: string; src: string }) {
  return (
    <Card className="rise-card p-4">
      <div className="logo-plate flex h-14 w-fit items-center">
        <img src={src} alt="" className="max-h-10 max-w-[11rem] object-contain" />
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">{category}</p>
      <h3 className="mt-1 text-lg font-semibold">{name}</h3>
    </Card>
  );
}

export function IntegrationSearch() {
  return <Input className="field toolbar-control" type="search" placeholder="Search connectors" />;
}`;

export const CN_CODE = `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* This repo's current helper is cx() in src/lib/cx.ts.
   It joins truthy class strings and does not merge Tailwind conflicts.
   Use cn() in the shadcn handoff. */`;
