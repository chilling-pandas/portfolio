"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/data/site";
import ResumeButton from "@/components/ResumeButton";
import ResumeDrawer from "@/components/ResumeDrawer";
import ThemeToggle from "@/components/ThemeToggle";


function NavList({
  onNavigate,
  mobile = false,
}: {
  onNavigate?: () => void;
  mobile?: boolean;
}) {
  const path = usePathname();
  return (
    <nav
      aria-label="Main"
      className={
        mobile
          ? "flex flex-col gap-1"
          : "hidden items-center gap-6 lg:flex"
      }
    >
      {nav.map((item) => {
        const active =
          item.href === "/" ? path === "/" : path.startsWith(item.href);

        // Uses default sans-serif font (no font-mono, no uppercase, no wide tracking)
        const base = mobile
          ? "rounded-md px-3 py-2 text-sm font-medium transition-colors"
          : "text-sm font-medium transition-colors";

        if (!item.ready) {
          return (
            <span
              key={item.href}
              className={`${base} cursor-not-allowed text-muted/40`}
              title="Coming soon"
            >
              {item.label}
            </span>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`${base} ${
              active
                ? mobile
                  ? "bg-panel text-accent"
                  : "text-accent"
                : "text-muted hover:text-text"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function TopLinks() {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {site.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          {l.label}
        </a>
      ))}
      <ThemeToggle className="ml-1" />
      {site.resumeUrl && (
        <ResumeButton className="ml-2 rounded-lg bg-accent px-4 py-1.5 text-sm font-semibold text-bg hover:opacity-90" />
      )}
    </div>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          {/* Left: Brand Mark */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 font-mono text-sm font-bold text-text"
          >
            <span className="text-accent">&gt;_</span>
            <span>sourav.manna</span>
          </Link>

          {/* Center: Horizontal Nav Links (matching main site sans-serif font) */}
          <NavList />

          {/* Right: Social Links + Resume (Desktop) */}
          <div className="hidden lg:block">
            <TopLinks />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded border border-line px-3 py-1.5 text-sm font-medium text-muted hover:text-text lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {open && (
          <div
            id="mobile-menu"
            className="flex flex-col gap-4 border-t border-line bg-bg px-4 py-4 lg:hidden"
          >
            <NavList mobile onNavigate={() => setOpen(false)} />
            <div className="border-t border-line pt-4">
              <TopLinks />
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full min-w-0 max-w-6xl px-4 py-10 sm:px-8 lg:py-12">
        {children}
      </main>

      <ResumeDrawer />
    </div>
  );
}