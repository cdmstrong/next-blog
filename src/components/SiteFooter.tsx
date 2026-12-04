import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { SITE_NAME, CONTACT, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const base = `/${locale}`;
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-bold">CB</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100">{SITE_NAME}</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{t(locale, "footer.tagline")}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">{t(locale, "footer.explore")}</h3>
            <div className="flex flex-col gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Link href={`${base}/services`} className="hover:text-blue-600 dark:hover:text-blue-400">{t(locale, "nav.services")}</Link>
              <Link href={`${base}/guides`} className="hover:text-blue-600 dark:hover:text-blue-400">{t(locale, "nav.guides")}</Link>
              <Link href={`${base}/about`} className="hover:text-blue-600 dark:hover:text-blue-400">{t(locale, "nav.about")}</Link>
              <Link href={`${base}/search`} className="hover:text-blue-600 dark:hover:text-blue-400">{t(locale, "nav.search")}</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">{t(locale, "footer.contact")}</h3>
            <div className="flex flex-col gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400">
                <Mail className="h-4 w-4" />{CONTACT.email}
              </a>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <MessageCircle className="h-4 w-4" />WhatsApp: {CONTACT.whatsappLabel}
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} {SITE_NAME}. {t(locale, "footer.copyright")}
        </div>
      </div>
    </footer>
  );
}
