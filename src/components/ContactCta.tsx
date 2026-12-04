import { Mail, MessageCircle } from "lucide-react";
import { CONTACT, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

export function ContactCta({ locale, id }: { locale: Locale; id?: string }) {
  return (
    <section id={id} className="rounded-2xl border border-blue-200 dark:border-blue-900 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 p-8 sm:p-12 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
        {t(locale, "cta.title")}
      </h2>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">{t(locale, "cta.subtitle")}</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={`mailto:${CONTACT.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          <Mail className="h-4 w-4" />
          {t(locale, "cta.email")}
        </a>
        <a
          href={`https://wa.me/${CONTACT.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          {t(locale, "cta.whatsapp")}
        </a>
      </div>
      <p className="mt-5 text-xs text-zinc-500 dark:text-zinc-400">
        {CONTACT.email} &middot; {CONTACT.whatsappLabel}
      </p>
    </section>
  );
}
