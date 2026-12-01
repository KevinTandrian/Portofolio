import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProjectBySlug, getProjectSlugs } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx-components";
import { ProjectBackBtn, ProjectFooterNav } from "@/components/project-nav-bar";
import { ArrowUpRight, Calendar, User, Award } from "lucide-react";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — Kevin Tandrian",
    };
  }

  return {
    title: `${project.meta.title} — Kevin Tandrian`,
    description: project.meta.description,
    openGraph: {
      title: `${project.meta.title} — Kevin Tandrian`,
      description: project.meta.description,
      type: "article",
    },
  };
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { meta, content } = project;
  // Strip redundant leading H1 from MDX if it duplicates the page header title
  const cleanedContent = content.replace(/^#\s+.+\r?\n+/, "");

  return (
    <article className="min-h-screen pb-20 pt-8 sm:pt-12">
      <div className="container max-w-4xl">
        {/* Back navigation */}
        <div className="mb-8">
          <ProjectBackBtn />
        </div>

        {/* Editorial Header */}
        <header className="editorial-rule-heavy pt-6 border-b border-rule pb-8 mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {meta.tags.map((tag) => (
              <span
                key={tag}
                className="editorial-label text-xs px-2.5 py-0.5 bg-paper-2 text-ink-2 border border-rule"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.04] text-ink max-w-none">
            {meta.title}
          </h1>

          <p className="editorial-standfirst mt-4 text-lg leading-relaxed text-justify max-w-none">
            {meta.description}
          </p>

          {/* Meta Info Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-y-3 gap-x-6 text-sm editorial-label text-ink-2 pt-4 border-t border-rule">
            {meta.role && (
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Role: <strong className="text-ink font-medium">{meta.role}</strong>
                </span>
              </div>
            )}
            {meta.date && (
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <time dateTime={meta.date} className="num">
                  {meta.date}
                </time>
              </div>
            )}
            {meta.metrics && (
              <div className="flex items-center gap-1.5">
                <Award className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Highlight: <strong className="text-ink font-medium num">{meta.metrics}</strong>
                </span>
              </div>
            )}
          </div>

          {/* Action Links */}
          {(meta.githubUrl || meta.demoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {meta.githubUrl && (
                <a
                  href={meta.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-control editorial-label h-10 px-4 border border-ink text-ink hover:bg-paper-2 inline-flex items-center gap-1.5 text-sm"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              {meta.demoUrl && (
                <a
                  href={meta.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-control editorial-label h-10 px-4 bg-accent text-accent-ink hover:bg-ink hover:text-paper inline-flex items-center gap-1.5 text-sm"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </header>

        {/* MDX Body Content */}
        <main className="max-w-none">
          <MDXRemote source={cleanedContent} components={mdxComponents} />
        </main>

        {/* Bottom CTA / Navigation */}
        <ProjectFooterNav />
      </div>
    </article>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <div className="container max-w-4xl py-16 text-sm editorial-label text-muted">
          Loading project...
        </div>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
