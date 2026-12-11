import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TranslatedPostPage, translatedPostMetadata, translatedStaticParams } from "@/components/TranslatedPostPage";
import { getTranslatedPost } from "@/lib/translated-posts";

const LOCALE = "es" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return translatedStaticParams(LOCALE);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return translatedPostMetadata(LOCALE, (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getTranslatedPost(LOCALE, slug)) notFound();
  return <TranslatedPostPage locale={LOCALE} slug={slug} />;
}
