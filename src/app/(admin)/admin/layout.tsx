"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isLoginPage = pathname?.includes("/login") ?? false;

  useEffect(() => {
    if (isLoginPage) {
      setMounted(true);
      return;
    }
    // Verify session via server API
    fetch("/api/admin/verify")
      .then((res) => res.json())
      .then((data) => {
        setIsAuthenticated(data.authenticated === true);
        setMounted(true);
      })
      .catch(() => {
        setIsAuthenticated(false);
        setMounted(true);
      });
  }, [isLoginPage]);

  useEffect(() => {
    if (!mounted) return;
    if (isAuthenticated) return;
    if (isLoginPage) return;
    window.location.href = "/admin/login/";
  }, [mounted, isAuthenticated, isLoginPage]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!mounted || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-zinc-900 dark:border-zinc-100" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <AdminSidebar pathname={pathname} />
      <div className="lg:ml-64">{children}</div>
    </div>
  );
}

function AdminSidebar({ pathname }: { pathname: string }) {
  const router = useRouter();

  const navItems = [
    { href: "/admin", label: "仪表盘", icon: "📊" },
    { href: "/admin/blog", label: "博客管理", icon: "📝" },
    { href: "/admin/resources", label: "资源管理", icon: "📦" },
    { href: "/admin/settings", label: "系统设置", icon: "⚙️" },
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // ignore
    }
    router.push("/admin/login");
  };

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex-col z-50">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          管理后台
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          博客管理系统
        </p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              pathname === item.href
                ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <span>🚪</span>
          退出登录
        </button>
      </div>
    </aside>
  );
}
