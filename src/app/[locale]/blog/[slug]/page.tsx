import { redirect } from "next/navigation";

/** Old article URLs redirect to the new Guides section. */
export default async function LegacyBlogPostRedirect({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  redirect(`/${locale}/guides/${encodeURIComponent(slug)}`);
}
