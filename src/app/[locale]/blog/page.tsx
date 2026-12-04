import { redirect } from "next/navigation";

/** Old URLs redirect to the new Guides section. */
export default async function LegacyBlogRedirect({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/guides`);
}
