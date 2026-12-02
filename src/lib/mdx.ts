import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface ProjectMeta {
  slug: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  date: string;
  tags: string[];
  featured?: boolean;
  demoUrl?: string;
  githubUrl?: string;
  coverImage?: string;
  role?: string;
  roleEn?: string;
  metrics?: string;
  metricsEn?: string;
}

export interface ProjectData {
  meta: ProjectMeta;
  content: string;
}

const PROJECTS_PATH = path.join(process.cwd(), "src", "content", "projects");

export function getProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_PATH)) {
    return [];
  }
  return fs
    .readdirSync(PROJECTS_PATH)
    .filter((file) => file.endsWith(".mdx") && !file.endsWith(".en.mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getProjectBySlug(slug: string, lang: "id" | "en" = "id"): ProjectData | null {
  try {
    const realSlug = slug.replace(/(\.en)?\.mdx$/, "");
    const basePath = path.join(PROJECTS_PATH, `${realSlug}.mdx`);
    const enPath = path.join(PROJECTS_PATH, `${realSlug}.en.mdx`);
    const targetPath = lang === "en" && fs.existsSync(enPath) ? enPath : basePath;

    if (!fs.existsSync(targetPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(targetPath, "utf8");
    const { data, content } = matter(fileContents);

    let enData: Record<string, unknown> = {};
    if (lang === "id" && fs.existsSync(enPath)) {
      enData = matter(fs.readFileSync(enPath, "utf8")).data;
    }

    const meta: ProjectMeta = {
      slug: realSlug,
      title: data.title ?? realSlug,
      titleEn: typeof enData.title === "string" ? enData.title : undefined,
      description: data.description ?? "",
      descriptionEn: typeof enData.description === "string" ? enData.description : undefined,
      date: data.date ?? "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      featured: Boolean(data.featured),
      demoUrl: data.demoUrl,
      githubUrl: data.githubUrl,
      coverImage: data.coverImage,
      role: data.role,
      roleEn: typeof enData.role === "string" ? enData.role : undefined,
      metrics: data.metrics,
      metricsEn: typeof enData.metrics === "string" ? enData.metrics : undefined,
    };

    return { meta, content };
  } catch (error) {
    console.error(`Error loading project ${slug}:`, error);
    return null;
  }
}

export function getAllProjects(): ProjectMeta[] {
  const slugs = getProjectSlugs();
  const projects = slugs
    .map((slug) => getProjectBySlug(slug)?.meta)
    .filter((meta): meta is ProjectMeta => meta !== undefined);

  return projects.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getAllProjects().filter((project) => project.featured);
}
