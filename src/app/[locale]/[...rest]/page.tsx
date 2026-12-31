import { notFound } from "next/navigation";
import en from "../../../../messages/en.json";
import pt from "../../../../messages/pt.json";

export function generateMetadata({ params }: { params: { locale: string } }) {
  return { title: (params.locale === "pt" ? pt : en).NotFound.metaTitle };
}

// faz URLs desconhecidas caírem no not-found.tsx do idioma
export default function CatchAll() {
  notFound();
}
