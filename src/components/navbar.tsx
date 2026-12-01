"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { Sun, Moon, Menu, X } from "lucide-react";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("theme_change", callback);
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("theme_change", callback);
    mediaQuery.removeEventListener("change", callback);
  };
}

function getThemeSnapshot(): boolean {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    return savedTheme === "dark";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getThemeServerSnapshot(): boolean {
  return false;
}

export function Navbar() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const { lang, setLang, t } = useLanguage();

  const toggleTheme = () => {
    const nextDark = !isDark;
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    window.dispatchEvent(new Event("theme_change"));
  };

  const toggleLanguage = () => {
    setLang(lang === "id" ? "en" : "id");
  };

  const navLinks = [
    { label: t("nav.projects"), href: "/#projects" },
    { label: t("nav.services"), href: "/#services" },
    { label: t("nav.about"), href: "/#about" },
    { label: t("nav.certifications"), href: "/#certifications" },
    { label: t("nav.experience"), href: "/#experience" },
  ];

  return (
    <header className="sticky top-0 z-300 w-full border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Masthead Wordmark */}
          <Link
            href="/"
            aria-label="Kevin Tandrian Home"
            className="editorial-label text-lg font-bold tracking-tight text-ink hover:text-accent editorial-control"
          >
            Kevin Tandrian
          </Link>

          {/* Desktop Masthead Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="editorial-label text-sm text-ink-2 hover:text-ink underline-offset-4 hover:underline decoration-accent editorial-control"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="editorial-control h-9 w-9 border border-rule flex items-center justify-center text-ink-2 hover:text-ink hover:border-ink cursor-pointer"
              title={isDark ? "Light Mode" : "Dark Mode"}
            >
              {isDark ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch language"
              className="editorial-control editorial-label h-9 px-3 border border-rule text-xs text-ink-2 hover:text-ink hover:border-ink flex items-center gap-1.5 cursor-pointer"
              title="Switch Language"
            >
              <span className={lang === "en" ? "text-ink font-semibold" : "text-muted"}>EN</span>
              <span className="text-rule-2">/</span>
              <span className={lang === "id" ? "text-ink font-semibold" : "text-muted"}>ID</span>
            </button>

            <a
              href="https://wa.me/6281342473119"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-control editorial-label h-9 px-4 bg-ink text-paper hover:bg-accent hover:text-accent-ink inline-flex items-center text-sm"
            >
              {t("nav.cta")}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch language"
              className="editorial-control editorial-label h-9 px-2.5 border border-rule text-xs text-ink"
            >
              {lang === "en" ? "EN" : "ID"}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="editorial-control h-9 w-9 border border-rule flex items-center justify-center text-ink"
            >
              {isDark ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="editorial-control h-9 w-9 border border-rule flex items-center justify-center text-ink"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-rule py-4">
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="editorial-label text-sm text-ink-2 hover:text-ink py-2.5 border-b border-rule/60 editorial-control"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3">
                <a
                  href="https://wa.me/6281342473119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-control editorial-label w-full h-11 bg-accent text-accent-ink flex items-center justify-center text-sm"
                >
                  {t("nav.cta")}
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
