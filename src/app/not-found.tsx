import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">404</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-8">Page not found.</p>
      <Link href="/en" className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
        Go home
      </Link>
    </div>
  );
}
