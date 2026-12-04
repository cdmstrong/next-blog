"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X, Globe2, Factory, Search, Info } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LOCALES, localeNames, SITE_NAME, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

const navItems = [
  { key: "home", path: "", icon: Globe2 },
  { key: "services", path: "/services", icon: Factory },
  { key: "guides", path: "/guides", icon: Search },
  { key: "about", path: "/about", icon: Info },
] as const;

export function SiteNavbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const base = `/${locale}`;
  const suffix = pathname.replace(new RegExp(`^/${locale}(/|$)`), "");

  const isActive = (path: string) =>
    path ? suffix.startsWith(path) : !suffix || suffix === "/";

  const switchLocale = (next: Locale) => {
    const newPath = `/${next}${suffix ? `/${suffix}` : ""}`;
    router.push(newPath);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href={base} className="flex items-center gap-2 font-bold text-lg tracking-tight text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-bold">CB</span>
            {SITE_NAME}
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <nav className="flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={`${base}${item.path}`}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {t(locale, `nav.${item.key}`)}
                </Link>
              ))}
              <Link
                href={`${base}/search`}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  suffix.startsWith("/search")
                    ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                <Search className="h-4 w-4" />
                {t(locale, "nav.search")}
              </Link>
            </nav>

            <div className="ml-2 flex items-center gap-2 border-l border-zinc-200 dark:border-zinc-800 pl-3">
              <div className="relative">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  aria-label={t(locale, "nav.language")}
                >
                  <Globe2 className="h-4 w-4" />
                  {locale.toUpperCase()}
                </button>
                {langOpen && (
                  <div className="absolute right-0 top-full mt-1 w-36 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-1 shadow-lg">
                    {LOCALES.map((l) => (
                      <button
                        key={l}
                        onClick={() => { switchLocale(l); setLangOpen(false); }}
                        className={`block w-full px-3 py-2 text-left text-sm transition-colors ${
                          l === locale
                            ? "font-semibold text-blue-600 dark:text-blue-400"
                            : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {localeNames[l]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <ThemeToggle />
              <a
                href={`${base}/services#contact`}
                className="ml-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                {t(locale, "cta.email")}
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <nav className="flex flex-col p-2 gap-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={`${base}${item.path}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <item.icon className="h-4 w-4" />
                {t(locale, `nav.${item.key}`)}
              </Link>
            ))}
            <Link
              href={`${base}/search`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <Search className="h-4 w-4" />
              {t(locale, "nav.search")}
            </Link>
            <div className="flex flex-wrap gap-2 px-3 py-2 border-t border-zinc-200 dark:border-zinc-800 mt-1">
              {LOCALES.map((l) => (
                <button
                  key={l}
                  onClick={() => switchLocale(l)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    l === locale
                      ? "bg-blue-600 text-white"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  {localeNames[l]}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
