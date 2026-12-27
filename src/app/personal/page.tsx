"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PersonalPage() {
  const router = useRouter();
  useEffect(() => router.replace("/student"), [router]);
  return (
    <main className="grid min-h-[60vh] place-items-center px-5">
      <a href="/student" className="text-sm font-bold text-vermilion">Continue to Student</a>
    </main>
  );
}
