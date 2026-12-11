import type { Metadata } from "next";
import { TranslatedIndexPage, translatedIndexMetadata } from "@/components/TranslatedPostPage";

export const metadata: Metadata = translatedIndexMetadata("pt");

export default function Page() {
  return <TranslatedIndexPage locale="pt" />;
}
