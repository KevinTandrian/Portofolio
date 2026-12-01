"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { ProjectMeta } from "@/lib/mdx";
import { ProjectCard } from "@/components/project-card";
import { CertificationsSection } from "@/components/certifications-section";
import { ImageLightbox } from "@/components/image-lightbox";
import {
  Code,
  GraduationCap,
  MapPin,
  Mail,
  ArrowUpRight,
  ArrowRight,
  Cpu,
  Wrench,
  CheckCircle2,
  Briefcase,
  FileBadge2,
} from "lucide-react";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function WhatsappIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.58c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.45 1.03 2.61.12.17 1.78 2.73 4.32 3.82.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.12-.22-.19-.47-.32z" />
    </svg>
  );
}

export function HomeView({ projects }: { projects: ProjectMeta[] }) {
  const { lang, t } = useLanguage();

  return (
    <div className="flex flex-col gap-24 sm:gap-32 pb-24 pt-10 sm:pt-16">
      {/* 1. Settled Editorial Hero */}
      <section className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 lg:gap-12 items-center pb-12 border-b border-rule">
          {/* Left: Headline, Standfirst & Actions */}
          <div className="flex flex-col items-start gap-6 min-w-0">
            <h1 className="text-ink leading-[0.94]">
              {t("hero.im")}
              {t("hero.name")}
              <br />
              {t("hero.roleTitle")}
            </h1>

            <p className="editorial-standfirst text-lg sm:text-xl leading-relaxed text-justify max-w-[48ch]">
              {t("hero.summary")}
            </p>

            {/* Two square editorial actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="editorial-control editorial-label h-12 px-6 bg-accent text-accent-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 active:scale-[0.98] disabled:opacity-55 inline-flex items-center gap-2 text-sm"
              >
                <span>{t("hero.ctaProjects")}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href="https://wa.me/6281342473119"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-control editorial-label h-12 px-6 border border-ink text-ink hover:bg-paper-2 inline-flex items-center gap-2 text-sm"
              >
                <WhatsappIcon className="h-4 w-4" />
                <span>{t("hero.ctaContact")}</span>
              </a>
            </div>

            {/* Direct links row */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm editorial-label text-ink-2">
              <a
                href="https://github.com/KevinTandrian"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-control inline-flex items-center gap-1.5 hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/kevin-tandrian/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-control inline-flex items-center gap-1.5 hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:kevintandrian9@gmail.com"
                className="editorial-control inline-flex items-center gap-1.5 hover:text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right: Framed Portrait Photograph */}
          <div className="flex justify-start lg:justify-end min-w-0">
            <figure className="space-y-2 w-full max-w-sm">
              <ImageLightbox
                src="/images/profile.jpg"
                alt="Kevin Tandrian"
                title="Kevin Tandrian"
                subtitle="Universitas Atma Jaya Makassar — Web Developer & IT Support"
                sizes="(max-width: 1024px) 100vw, 384px"
                priority
                triggerClassName="aspect-[4/5] w-full border border-rule-2 bg-paper-2"
                imageClassName="h-full w-full object-cover object-top"
              />
              <figcaption className="editorial-label text-xs text-muted">
                {t("hero.basedIn")}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Featured Projects Index (right after Hero per draw) */}
      <section id="projects" className="container scroll-mt-24">
        <div className="editorial-rule-heavy pt-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-rule-2">
            <h2 className="text-ink">{t("projects.title")}</h2>
            <p className="editorial-standfirst text-base max-w-[44ch]">
              {t("projects.subtitle")}
            </p>
          </div>

          <div>
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Technical Capabilities (3-column hairline grid) */}
      <section id="services" className="container scroll-mt-24">
        <div className="editorial-rule-heavy pt-6">
          <h2 className="text-ink mb-8">{t("services.title")}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-rule divide-y md:divide-y-0 md:divide-x divide-rule">
            <div className="py-6 md:pr-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-ink">
                  <Code className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-xl text-ink">{t("services.webTitle")}</h3>
                </div>
                <p className="text-base text-ink-2 leading-relaxed text-justify">
                  {t("services.webDesc")}
                </p>
              </div>
              <a
                href="#projects"
                className="editorial-control editorial-label inline-flex items-center gap-1.5 text-sm text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent w-fit"
              >
                <span>{t("services.learnMore")}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>

            <div className="py-6 md:px-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-ink">
                  <Wrench className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-xl text-ink">{t("services.supportTitle")}</h3>
                </div>
                <p className="text-base text-ink-2 leading-relaxed text-justify">
                  {t("services.supportDesc")}
                </p>
              </div>
              <a
                href="#experience"
                className="editorial-control editorial-label inline-flex items-center gap-1.5 text-sm text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent w-fit"
              >
                <span>{t("services.learnMore")}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>

            <div className="py-6 md:pl-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-ink">
                  <Cpu className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-xl text-ink">{t("services.aiTitle")}</h3>
                </div>
                <p className="text-base text-ink-2 leading-relaxed text-justify">
                  {t("services.aiDesc")}
                </p>
              </div>
              <Link
                href="/projects/deepfake-detection"
                className="editorial-control editorial-label inline-flex items-center gap-1.5 text-sm text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent w-fit"
              >
                <span>{t("services.learnMore")}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. About Band (Forest-Green Brand Surface + Amber Highlights) */}
      <section id="about" className="bg-accent text-accent-ink py-16 sm:py-20 scroll-mt-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 lg:gap-12 items-start">
            <div className="space-y-5 min-w-0">
              <h2 className="text-accent-ink">{t("about.name")}</h2>

              <div className="space-y-4 text-base text-accent-ink/90 leading-relaxed text-justify max-w-[62ch]">
                <p>{t("about.p1")}</p>
                <p>{t("about.p2")}</p>
                <p>{t("about.p3")}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-accent-ink/20 pt-8 lg:pt-0 lg:pl-10">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
                <div>
                  <dd className="editorial-label text-3xl font-bold text-amber num">
                    {t("about.statGpa")}
                  </dd>
                  <dt className="editorial-label text-xs text-accent-ink/80 mt-1">
                    {t("about.statGpaDesc")}
                  </dt>
                </div>
                <div>
                  <dd className="editorial-label text-3xl font-bold text-amber num">
                    {t("about.statResearch")}
                  </dd>
                  <dt className="editorial-label text-xs text-accent-ink/80 mt-1">
                    {t("about.statResearchDesc")}
                  </dt>
                </div>
                <div>
                  <dd className="editorial-label text-lg font-medium text-accent-ink">
                    {t("about.statDegree")}
                  </dd>
                  <dt className="editorial-label text-xs text-accent-ink/80 mt-1">
                    {t("about.statDegreeDesc")}
                  </dt>
                </div>
                <div>
                  <dd className="editorial-label text-lg font-medium text-accent-ink">
                    {t("about.statStatus")}
                  </dd>
                  <dt className="editorial-label text-xs text-accent-ink/80 mt-1">
                    {t("about.statStatusDesc")}
                  </dt>
                </div>
              </dl>

              <div className="pt-4 border-t border-accent-ink/20">
                <a
                  href="https://wa.me/6281342473119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-control editorial-label h-12 px-6 bg-paper text-ink hover:bg-amber hover:text-ink inline-flex items-center justify-center gap-2 text-sm"
                >
                  <WhatsappIcon className="h-4 w-4" />
                  <span className="num">WhatsApp: 0813-4247-3119</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Certifications Ledger */}
      <CertificationsSection />

      {/* 6. Experience & Education */}
      <section id="experience" className="container scroll-mt-24">
        <div className="editorial-rule-heavy pt-6">
          <h2 className="text-ink mb-8">{t("exp.title")}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 border-t border-rule-2 pt-8">
            {/* Work / Internship */}
            <div className="space-y-5 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs editorial-label text-muted mb-1">
                    <Briefcase className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{t("exp.internRole")}</span>
                  </div>
                  <h3 className="text-2xl text-ink">{t("exp.company")}</h3>
                </div>
                <span className="text-xs editorial-label text-muted num">
                  {t("exp.period")}
                </span>
              </div>

              <p className="text-base text-ink-2 leading-relaxed text-justify">
                {t("exp.internSummary")}
              </p>

              <ul className="space-y-2.5 pt-1">
                {[t("exp.task1"), t("exp.task2"), t("exp.task3"), t("exp.task4")].map((task) => (
                  <li key={task} className="flex items-start gap-2.5 text-sm text-ink-2">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>

              {/* Internship Certificate Inline Preview */}
              <div className="pt-5 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <ImageLightbox
                    src="/images/sertifikat-magang.jpg"
                    alt="Sertifikat Magang PT. SuracoJaya AbadiMotor"
                    title={t("exp.certModalTitle")}
                    subtitle="Periode Magang: Agustus 2025 - Oktober 2025"
                    sizes="96px"
                    triggerClassName="h-16 w-24 shrink-0 border border-rule-2 bg-paper-2"
                    imageClassName="h-full w-full object-cover object-center"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 text-sm editorial-label text-ink">
                      <FileBadge2 className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span>{t("exp.certModalTitle")}</span>
                    </div>
                    <p className="text-xs text-muted mt-0.5">
                      {lang === "id"
                        ? "Klik gambar untuk membuka sertifikat"
                        : "Click image to open certificate"}
                    </p>
                  </div>
                </div>

                <ImageLightbox
                  src="/images/sertifikat-magang.jpg"
                  alt="Sertifikat Magang PT. SuracoJaya AbadiMotor"
                  title={t("exp.certModalTitle")}
                  subtitle="Periode Magang: Agustus 2025 - Oktober 2025"
                  triggerClassName="editorial-control editorial-label inline-flex items-center gap-1.5 h-9 px-3.5 border border-ink text-xs text-ink hover:bg-paper-2 cursor-pointer shrink-0"
                >
                  <span>{t("exp.viewCert")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </ImageLightbox>
              </div>
            </div>

            {/* Academic Background */}
            <div className="bg-paper-2 p-6 sm:p-8 border-t border-rule-2 lg:border-t-0 lg:border-l lg:border-rule space-y-5 min-w-0">
              <div className="border-b border-rule pb-4">
                <div className="inline-flex items-center gap-1.5 text-xs editorial-label text-muted mb-1">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t("edu.univ")}</span>
                </div>
                <h3 className="text-xl text-ink">{t("edu.major")}</h3>
                <p className="editorial-label text-sm text-accent font-semibold num mt-2">
                  {t("edu.gpaBadge")}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="editorial-label text-sm font-semibold text-ink">
                  {t("edu.thesisTitle")}
                </h4>
                <p className="text-sm text-ink-2 leading-relaxed text-justify">
                  {t("edu.thesisDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact (Editorial Letter Close) */}
      <section id="contact" className="container scroll-mt-24">
        <div className="editorial-rule-heavy pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 items-end">
            <div className="space-y-4">
              <h2 className="text-ink">{t("contact.title")}</h2>
              <p className="editorial-standfirst text-lg leading-relaxed max-w-[50ch]">
                {t("contact.desc")}
              </p>
            </div>

            <div className="flex flex-col lg:items-end gap-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/6281342473119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-control editorial-label h-12 px-6 bg-accent text-accent-ink hover:bg-ink hover:text-paper inline-flex items-center gap-2 text-sm"
                >
                  <WhatsappIcon className="h-4 w-4" />
                  <span>{t("contact.waBtn")}</span>
                </a>

                <a
                  href="mailto:kevintandrian9@gmail.com"
                  className="editorial-control editorial-label h-12 px-6 border border-ink text-ink hover:bg-paper-2 inline-flex items-center gap-2 text-sm"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t("contact.emailBtn")}</span>
                </a>
              </div>

              <div className="flex items-center gap-1.5 text-xs editorial-label text-muted">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Makassar, Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
