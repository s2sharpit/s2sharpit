"use client";

import Glass from "@/components/Glass";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <Glass role="contentinfo" className="flex flex-col items-center justify-between gap-2 rounded-3xl px-6 py-4 text-xs sm:rounded-full sm:flex-row">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span className="opacity-70">Built with Next.js, Tailwind CSS &amp; liquid glass.</span>
    </Glass>
  );
}
