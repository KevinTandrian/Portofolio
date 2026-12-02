"use client";

import Link from "next/link";
import { ProjectMeta } from "@/lib/mdx";
import { useLanguage } from "@/lib/i18n";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: ProjectMeta;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { lang, t } = useLanguage();
  const title = lang === "en" && project.titleEn ? project.titleEn : project.title;
  const description = lang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

  return (
    <article className="group py-8 border-b border-rule grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left 7 columns: Title + Standfirst + Tags */}
      <div className="lg:col-span-7 space-y-3 min-w-0">
        <div className="flex flex-wrap items-center gap-3 text-xs editorial-label text-muted">
          <span>{project.role || "Project"}</span>
          {project.date && (
            <time dateTime={project.date} className="num text-muted">
              {project.date}
            </time>
          )}
        </div>

        <h3 className="text-2xl sm:text-3xl leading-[1.08] text-ink">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-accent underline-offset-4 group-hover:underline decoration-accent editorial-control"
          >
            {title}
          </Link>
        </h3>

        <p className="editorial-standfirst text-base leading-relaxed text-justify max-w-[60ch]">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="editorial-label text-xs px-2 py-0.5 bg-paper-2 text-ink-2 border border-rule"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right 5 columns: Highlight metric + Actions */}
      <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-4 lg:text-right">
        {project.metrics && (
          <p className="editorial-label text-sm text-ink num bg-paper-2 px-3 py-1.5 border-l-2 border-accent w-fit lg:ml-auto">
            {project.metrics}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="editorial-control editorial-label inline-flex items-center gap-1.5 text-sm text-ink underline underline-offset-4 decoration-rule-2 hover:decoration-accent"
          >
            <span>{t("projects.viewCase")}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-control editorial-label inline-flex items-center gap-1 text-sm text-muted hover:text-ink underline underline-offset-4 decoration-rule hover:decoration-ink"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
