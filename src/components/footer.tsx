"use client";

import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-rule py-10 text-sm text-muted">
      <div className="container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="editorial-label text-ink font-medium">Kevin Tandrian</p>
          <p className="text-xs text-muted num">
            Makassar, Indonesia, 2026. {t("footer.rights")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-ink-2">
          <a
            href="https://github.com/KevinTandrian"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent editorial-control"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/kevin-tandrian/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent editorial-control"
          >
            LinkedIn
          </a>
          <a
            href="mailto:kevintandrian9@gmail.com"
            className="hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent editorial-control"
          >
            Email
          </a>
          <a
            href="https://wa.me/6281342473119"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent editorial-control"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
