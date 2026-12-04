import { Globe2, Factory, Stethoscope, Search, Mail, MessageCircle } from "lucide-react";

export const SITE_NAME = "ChinaBuddy";
export const SITE_URL = "https://getchinabuddy.com";
export const SITE_DESCRIPTION =
  "ChinaBuddy helps foreigners in China with factory visits, medical appointments, and supplier sourcing — your local buddy for getting things done.";

// Contact details — replace with real values before launch.
export const CONTACT = {
  email: "hello@getchinabuddy.com",
  whatsapp: "8613800000000", // digits only, with country code
  whatsappLabel: "+86 138 0000 0000",
};

export const LOCALES = ["en", "ja", "ko", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const navItems = [
  { key: "home", href: "", icon: Globe2 },
  { key: "services", href: "/services", icon: Factory },
  { key: "guides", href: "/guides", icon: Search },
  { key: "about", href: "/about", icon: Globe2 },
] as const;

export const serviceItems = [
  { slug: "factory-visit", icon: Factory },
  { slug: "doctor-visit", icon: Stethoscope },
  { slug: "supplier-sourcing", icon: Search },
] as const;

export const contactIcons = { email: Mail, whatsapp: MessageCircle };
