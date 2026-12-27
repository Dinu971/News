import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", description: "Inkbyte privacy policy.", alternates: { canonical: "/privacy-policy" }, openGraph: { title: "Privacy Policy | Inkbyte", description: "Inkbyte privacy policy.", images: ["/og-image.svg"] }, twitter: { card: "summary_large_image", title: "Privacy Policy | Inkbyte", description: "Inkbyte privacy policy.", images: ["/og-image.svg"] } };
export default function Page() { return <><Header /><main className="mx-auto min-h-[50vh] max-w-3xl px-5 py-20"><h1 className="text-5xl font-bold tracking-tight">Privacy Policy</h1><p className="mt-6 leading-relaxed text-muted">We do not sell personal information. Analytics and publisher redirects are subject to their respective privacy practices.</p></main><Footer /></>; }
