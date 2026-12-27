import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "About", description: "Learn about the Inkbyte independent global news reader.", alternates: { canonical: "/about" }, openGraph: { title: "About Inkbyte", description: "Learn about the Inkbyte independent global news reader.", images: ["/og-image.svg"] }, twitter: { card: "summary_large_image", title: "About Inkbyte", description: "Learn about the Inkbyte independent global news reader.", images: ["/og-image.svg"] } };
export default function Page() { return <><Header /><main className="mx-auto min-h-[50vh] max-w-3xl px-5 py-20"><h1 className="text-5xl font-bold tracking-tight">About Inkbyte</h1><p className="mt-6 leading-relaxed text-muted">Inkbyte is an independent global news reader built to make complex stories easy to understand.</p></main><Footer /></>; }
