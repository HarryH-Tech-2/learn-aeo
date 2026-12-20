"use client";

import { useSession, signOut } from "next-auth/react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { useAuthModal } from "@/components/AuthModal";
import BrandMark from "@/components/BrandMark";

export default function Navbar({ lightHero = false }: { lightHero?: boolean } = {}) {
  const { data: session } = useSession();
  const { openAuthModal } = useAuthModal();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      // enter-down: CSS slide-in on load (was a framer-motion animate)
      className={`${isHome ? "home-nav" : ""} enter-down lg:fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-obsidian/95 backdrop-blur-xl shadow-lg shadow-black/20"
          : `bg-transparent${isHome && !lightHero ? " hero-media" : ""}`
      }`}
    >
      <div className={isHome ? "home-width" : "max-w-[1600px] mx-auto px-6 md:px-8 lg:px-4 xl:px-8 2xl:px-16"}>
        <div className="flex items-center justify-between h-20 md:h-[5.25rem] relative">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 group min-w-0 shrink-0">
            {/* The favicon motif: a search bar split by a gold seam */}
            <BrandMark className="w-9 h-9 md:w-10 md:h-10 transition-transform duration-300 group-hover:scale-110" />
            <span className="nav-wordmark font-display text-[1.65rem] md:text-[2rem] lg:text-[1.65rem] xl:text-[2rem] tracking-wide text-sand-100 group-hover:text-cyan-400 transition-colors truncate">
              {SITE.name}
            </span>
          </Link>

          {/* Desktop Nav - Center */}
          {/* Centered between the logo and the right-hand controls (flex, not
              absolute, so it can never collide with either at narrow widths). */}
          <div className="hidden lg:flex flex-1 min-w-0 items-center justify-center gap-6 2xl:gap-8 px-3 whitespace-nowrap">
            <NavLink href="/course">Course</NavLink>
            <NavLink href="/pricing">Pricing</NavLink>
            <NavLink href="/blog/what-is-aeo">What is AEO?</NavLink>
            <Resources />
            <NavLink href="/about">About</NavLink>
          </div>

          {/* Desktop Nav - Right */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4 shrink-0">
            {session ? (
              <>
                <Link href="/dashboard" className="nav-cta">
                  Dashboard
                </Link>
                <Link href="/account" className="nav-signin">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="3.6" />
                    <path d="M4.5 20c1.2-3.6 4.1-5.4 7.5-5.4s6.3 1.8 7.5 5.4" />
                  </svg>
                  Account
                </Link>
                <button onClick={() => signOut({ callbackUrl: "/" })} className="nav-link font-body text-base 2xl:text-lg text-sand-200 hover:text-gold-400 transition-colors">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuthModal({ mode: "signin" })}
                  className="nav-signin nav-cta-plain"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal({ mode: "signup" })}
                  className="nav-cta nav-cta-plain"
                >
                  Sign up
                </button>
              </>
            )}
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-1">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="text-sand-200 hover:text-gold-400 p-2 transition-colors"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu — always rendered; .accordion-panel (globals.css)
          animates it open/closed and hides it from focus/AT when closed. */}
      <div className="lg:hidden">
        <div
          id="mobile-menu"
          className="accordion-panel bg-obsidian"
          data-open={menuOpen ? "true" : "false"}
        >
          <div>
          <div className="border-t border-gold-700/20">
            <div className="px-6 py-6 flex flex-col">
              {/* User greeting when signed in */}
              {session && (
                <div className="pb-5 mb-3 border-b border-gold-700/15">
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gold-500 mb-1">
                    Signed in as
                  </p>
                  <p className="font-body text-sm text-sand-200 truncate">
                    {session.user?.email}
                  </p>
                </div>
              )}

              {session && (
                <>
                  <Link href="/dashboard" className="btn-primary w-full mb-3" onClick={() => setMenuOpen(false)}>
                    Dashboard
                  </Link>
                  <MobileLink href="/account" onClick={() => setMenuOpen(false)}>Account</MobileLink>
                </>
              )}
              <MobileLink href="/course" onClick={() => setMenuOpen(false)}>Course</MobileLink>
              <MobileLink href="/pricing" onClick={() => setMenuOpen(false)}>Pricing</MobileLink>
              <MobileLink href="/blog/what-is-aeo" onClick={() => setMenuOpen(false)}>What is AEO?</MobileLink>
              <Resources key={String(menuOpen)} onNavigate={() => setMenuOpen(false)} />
              <MobileLink href="/about" onClick={() => setMenuOpen(false)}>About</MobileLink>

              {session ? (
                <>
                  {/* Sign Out at the bottom */}
                  <div className="pt-5 mt-3 border-t border-gold-700/15">
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                      className="block w-full text-left font-body text-sand-400 hover:text-terracotta text-base py-3 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Account section */}
                  <div className="pt-5 mt-3 border-t border-gold-700/15">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        openAuthModal({ mode: "signup" });
                      }}
                      className="btn-primary w-full justify-center text-sm py-3 mb-1"
                    >
                      Sign up
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        openAuthModal({ mode: "signin" });
                      }}
                      className="flex w-full items-center justify-between font-body text-sand-200 hover:text-gold-400 text-base py-3 transition-colors"
                    >
                      <span>Log in</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

const resources = [
  { href: "/blog", label: "Blog" },
  { href: "/course#industry-guides", label: "Industry guides" },
  { href: "/glossary", label: "AEO glossary" },
  { href: "/tools", label: "Free tools" },
];

function Resources({ onNavigate }: { onNavigate?: () => void }) {
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = panel.current!;
    function dismiss(event: Event) {
      if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  return (
    <details
      ref={panel}
      className="group relative border-b border-gold-700/10 lg:border-none"
      onKeyDown={event => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="nav-link flex cursor-pointer list-none items-center justify-between gap-1.5 py-3 text-base text-sand-200 transition-colors hover:text-gold-400 lg:py-0 lg:tracking-wide 2xl:text-lg [&::-webkit-details-marker]:hidden">
        Resources
        <svg aria-hidden="true" className="size-4 group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="mb-3 rounded-xl bg-white p-1.5 text-slate-800 lg:absolute lg:left-1/2 lg:top-full lg:z-10 lg:mt-4 lg:w-52 lg:-translate-x-1/2 lg:border lg:border-slate-200 lg:shadow-xl">
        {resources.map(item => (
          <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-3 hover:bg-blue-50 hover:text-blue-700 focus-visible:bg-blue-50"
            onClick={() => {
              if (panel.current) panel.current.open = false;
              onNavigate?.();
            }}>
            {item.label}
          </Link>
        ))}
      </div>
    </details>
  );
}

function NavLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`nav-link relative font-body text-base 2xl:text-lg text-sand-200 hover:text-gold-400 transition-colors duration-300 tracking-wide after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 after:transition-all after:duration-300 hover:after:w-full ${className}`}
    >
      {children}
    </a>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="flex items-center justify-between font-body text-sand-200 hover:text-gold-400 text-base py-3 transition-colors border-b border-gold-700/10 last:border-b-0 group"
    >
      <span>{children}</span>
      <svg
        className="w-4 h-4 text-sand-500 group-hover:text-gold-500 group-hover:translate-x-0.5 transition-all"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  );
}
