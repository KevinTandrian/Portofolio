"use client";

import { useState } from "react";
import { certificatesData } from "@/lib/certificates";
import { useLanguage } from "@/lib/i18n";
import { ExternalLink, FileText } from "lucide-react";

export function CertificationsSection() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "web" | "cloud-ai" | "tools">("all");

  const filterTabs = [
    { key: "all", label: t("cert.all") },
    { key: "web", label: t("cert.web") },
    { key: "cloud-ai", label: t("cert.cloudAi") },
    { key: "tools", label: t("cert.tools") },
  ] as const;

  const filteredCerts = certificatesData.filter((c) => {
    if (filter === "all") return true;
    return c.category === filter;
  });

  return (
    <section id="certifications" className="container scroll-mt-24">
      <div className="editorial-rule-heavy pt-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <h2 className="text-ink">{t("cert.title")}</h2>
            <p className="editorial-standfirst text-base max-w-[55ch]">
              {t("cert.desc")}
            </p>
          </div>

          {/* Square Editorial Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter certifications">
            {filterTabs.map((tab) => {
              const isActive = filter === tab.key;
              const count =
                tab.key === "all"
                  ? certificatesData.length
                  : certificatesData.filter((c) => c.category === tab.key).length;

              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.key)}
                  className={`editorial-control editorial-label inline-flex items-center gap-2 h-9 px-3.5 text-xs border cursor-pointer ${
                    isActive
                      ? "bg-ink text-paper border-ink"
                      : "bg-paper text-ink-2 border-rule hover:border-ink"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`num ${isActive ? "text-paper/80" : "text-muted"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-ruled 2-column ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-rule-2">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="py-6 md:px-6 border-b border-rule md:odd:border-r md:odd:pl-0 md:even:pr-0 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4 text-xs editorial-label text-muted">
                  <span className="text-ink-2">{cert.issuer}</span>
                  <time className="num">{cert.issueDate}</time>
                </div>

                <h3 className="text-lg leading-snug text-ink">
                  {lang === "id" ? cert.title : cert.titleEn}
                </h3>

                {cert.credentialId && (
                  <p className="text-xs editorial-label text-muted num">
                    ID {cert.credentialId}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="editorial-label text-xs px-2 py-0.5 bg-paper-2 text-ink-2 border border-rule"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2 text-xs editorial-label">
                {cert.pdfUrl && (
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-control inline-flex items-center gap-1.5 text-ink-2 hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent"
                  >
                    <FileText className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{lang === "id" ? "Buka PDF" : "View PDF"}</span>
                  </a>
                )}

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-control inline-flex items-center gap-1 text-ink hover:text-accent underline underline-offset-4 decoration-rule-2 hover:decoration-accent ml-auto"
                  >
                    <span>{t("cert.verify")}</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
