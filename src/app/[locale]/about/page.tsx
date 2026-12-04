import type { Metadata } from "next";
import { ShieldCheck, Clock3, MapPin } from "lucide-react";
import { isLocale, SITE_URL, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { ContactCta } from "@/components/ContactCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: { canonical: `${SITE_URL}/${locale}/about` } };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;

  const values = [
    { key: "value1", icon: ShieldCheck },
    { key: "value2", icon: Clock3 },
    { key: "value3", icon: MapPin },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">{t(locale, "about.title")}</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">{t(locale, "about.subtitle")}</p>
      </div>

      <div className="prose prose-zinc dark:prose-invert max-w-none mb-16">
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{t(locale, "about.p1")}</p>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{t(locale, "about.p2")}</p>
      </div>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 text-center">{t(locale, "about.values.title")}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map(({ key, icon: Icon }) => (
            <div key={key} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mb-4">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{t(locale, `about.${key}.title`)}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{t(locale, `about.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactCta locale={locale} />
    </div>
  );
}
