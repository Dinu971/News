import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms", description: "Inkbyte terms of use.", alternates: { canonical: "/terms" }, openGraph: { title: "Terms | Inkbyte", description: "Inkbyte terms of use.", images: ["/og-image.svg"] }, twitter: { card: "summary_large_image", title: "Terms | Inkbyte", description: "Inkbyte terms of use.", images: ["/og-image.svg"] } };
export default function Page() { return <><Header /><main className="mx-auto min-h-[50vh] max-w-3xl px-5 py-20"><h1 className="text-5xl font-bold tracking-tight">Terms</h1><p className="mt-6 leading-relaxed text-muted">Inkbyte links to third-party publisher reporting. All publication trademarks and copyrights remain with their respective owners.</p></main><Footer /></>; }
