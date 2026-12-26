"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  href: string;
  label: string;
  sectionId: string;
  routePrefix?: string;
}

const navItems: NavItem[] = [
  { id: "hero", href: "/#hero", label: "Home", sectionId: "hero" },
  {
    id: "about",
    href: "/#about",
    label: "About",
    sectionId: "about",
    routePrefix: "/about",
  },
  { id: "resume", href: "/#resume", label: "Resume", sectionId: "resume" },
  {
    id: "services",
    href: "/#services",
    label: "Capabilities",
    sectionId: "services",
    routePrefix: "/capabilities",
  },
  {
    id: "portfolio",
    href: "/#portfolio",
    label: "Portfolio",
    sectionId: "portfolio",
    routePrefix: "/projects",
  },
  {
    id: "articles",
    href: "/#articles",
    label: "Articles",
    sectionId: "articles",
    routePrefix: "/articles",
  },
  {
    id: "contact",
    href: "/#contact",
    label: "Contact",
    sectionId: "contact",
    routePrefix: "/contact",
  },
];

export function SiteHeader({
  brandName = "Joseph Muiruri",
}: {
  brandName?: string;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("hero");

  const isHome = pathname === "/" || pathname === "";

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      if (!isHome) return;

      // Highlight Contact when scrolled to the bottom of the document
      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const probePosition = scrollY + 140;
      let current = "hero";

      for (const item of navItems) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        if (probePosition >= el.offsetTop) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isHome]);

  function isItemActive(item: NavItem): boolean {
    if (isHome) {
      return activeSection === item.id;
    }
    if (item.routePrefix && pathname) {
      return (
        pathname === item.routePrefix ||
        pathname.startsWith(`${item.routePrefix}/`)
      );
    }
    return false;
  }

  return (
    <header
      id="header"
      className={cn(
        "sticky top-0 z-40 w-full bg-black text-white transition-shadow duration-300",
        scrolled && "shadow-[0_0_18px_rgba(0,0,0,0.28)]"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="container flex h-[78px] items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-[26px] font-bold leading-none tracking-tight text-white sm:text-[30px]"
        >
          {brandName}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  if (isHome) setActiveSection(item.id);
                }}
                className={cn(
                  "devfolio-nav-link font-nav text-[15px] font-normal transition-colors",
                  active
                    ? "active text-white"
                    : "text-white/75 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-black px-6 py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      if (isHome) setActiveSection(item.id);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "block py-1.5 font-nav text-[16px] font-medium transition-colors",
                      active
                        ? "text-[#4da3ff]"
                        : "text-white/90 hover:text-[#4da3ff]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
