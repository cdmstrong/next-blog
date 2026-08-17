import type { Metadata } from "next";
import "./globals.css";
import { LayoutShell } from "@/components/LayoutShell";

const SITE_NAME = "东哥科技博客";
const SITE_URL = "https://blog.dgkjchen.top";
const SITE_DESCRIPTION = "东哥科技博客——专注前沿AI技术实践分享、开源项目解读、开发工具推荐与编程资源下载，助力开发者高效成长";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — AI技术实践分享与开发资源下载`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ["AI技术", "人工智能", "技术博客", "前端开发", "编程资源", "Next.js", "TypeScript", "开发工具"],
  authors: [{ name: "东哥" }],
  creator: "东哥",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — AI技术实践分享与开发资源下载`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `${SITE_NAME} — AI技术实践分享与开发资源下载`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "zh-CN": SITE_URL,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else if (theme === 'light') {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
