"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function ProjectBackBtn() {
  const { lang } = useLanguage();
  return (
    <Link
      href="/#projects"
      className="editorial-control editorial-label inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent"
    >
      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      <span>{lang === "id" ? "Kembali ke Proyek" : "Back to Projects"}</span>
    </Link>
  );
}

export function ProjectFooterNav() {
  const { lang } = useLanguage();
  return (
    <footer className="mt-16 border-t border-rule pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <Link
        href="/#projects"
        className="editorial-control editorial-label inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        <span>{lang === "id" ? "Lihat Semua Proyek" : "View All Projects"}</span>
      </Link>

      <a
        href="https://wa.me/6281342473119"
        target="_blank"
        rel="noopener noreferrer"
        className="editorial-control editorial-label h-10 px-5 bg-accent text-accent-ink hover:bg-ink hover:text-paper inline-flex items-center gap-1.5 text-sm"
      >
        <span>{lang === "id" ? "Diskusi via WhatsApp" : "Discuss on WhatsApp"}</span>
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </a>
    </footer>
  );
}
