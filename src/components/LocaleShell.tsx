import type { Locale } from "@/lib/site";
import { SiteNavbar } from "@/components/SiteNavbar";
import { SiteFooter } from "@/components/SiteFooter";

export function LocaleShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <>
      <SiteNavbar locale={locale} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale} />
    </>
  );
}
