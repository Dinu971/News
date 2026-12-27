"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function StudentPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <Header />
      <main className="bg-hero-line-grid px-5 py-16 md:py-20">
        <div className="mx-auto flex min-h-[520px] max-w-3xl flex-col items-center justify-center text-center">
          <span className="rounded-full bg-vermilion/10 px-4 py-2 text-xs font-bold tracking-wide text-vermilion">COMING SOON</span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-ink md:text-6xl">Student Hub is Launching Soon</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            A dedicated space for exam updates, scholarships, internships, campus tech, and career briefs—curated for students in India and globally.
          </p>
          {submitted ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-sm font-bold text-emerald-700">
              You're on the waitlist!
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 flex w-full max-w-xl rounded-full bg-white p-1.5 shadow-[0_12px_40px_rgba(17,17,17,.08)]">
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="min-w-0 flex-1 rounded-full px-5 text-sm outline-none"
                placeholder="Enter your email"
              />
              <button type="submit" className="rounded-full bg-vermilion px-5 py-3 text-sm font-bold text-white">Notify Me</button>
            </form>
          )}
          <a href="/" className="mt-8 flex items-center gap-2 text-sm font-bold text-ink hover:text-vermilion">
            Explore Home <ArrowRight size={16} />
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
