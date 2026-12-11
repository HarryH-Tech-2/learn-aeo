import type { Metadata } from "next";
import { TranslatedIndexPage, translatedIndexMetadata } from "@/components/TranslatedPostPage";

export const metadata: Metadata = translatedIndexMetadata("es");

export default function Page() {
  return <TranslatedIndexPage locale="es" />;
}
