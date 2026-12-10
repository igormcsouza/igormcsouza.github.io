import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { GitHub } from "@mui/icons-material";
import { data } from "@/lib/utils";
import { Button } from "./ui/button";
import getImage from "./image/utils";

interface ProjectItem {
  name: string;
  tagline: string;
  image: string;
  description: string;
  tags: string[];
  visibility: string;
  links: {
    website: string;
    websiteLabel?: string;
    github: string;
  };
}

function getCardSpanClasses(index: number, total: number): string {
  if (total === 5) {
    if (index === 0) return "md:col-span-2 lg:col-span-3";
    if (index === 1) return "md:col-span-1 lg:col-span-3";
    return "md:col-span-1 lg:col-span-2";
  }
  return "md:col-span-1 lg:col-span-2";
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: ProjectItem;
  index: number;
  total: number;
}) {
  const isFeatured = total === 5 && index < 2;
  const isPrivate = project.visibility === "private";
  const hasWebsite = Boolean(project.links.website);
  const hasGithub = Boolean(project.links.github);

  return (
    <li className={getCardSpanClasses(index, total)}>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md">
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border/60 bg-muted">
          <Image
            src={getImage(project.image)}
            alt={`${project.name} — ${project.tagline}`}
            sizes={
              isFeatured
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col gap-4 p-5">
          <div className="space-y-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-semibold tracking-tight">
                {project.name}
              </h3>
              <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                {isPrivate ? (
                  <>
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Private
                  </>
                ) : (
                  "Open Source"
                )}
              </span>
            </div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {project.tagline}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul
            className="mt-auto flex flex-wrap gap-1.5 pt-1"
            aria-label={`${project.name} technologies`}
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-border bg-secondary/70 px-2 py-0.5 text-xs font-medium text-secondary-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
            {hasWebsite && (
              <Button asChild size="sm" className="gap-1.5">
                <Link
                  href={project.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.links.websiteLabel || "Visit"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            )}
            {hasGithub && (
              <Button
                asChild
                size="sm"
                variant={hasWebsite ? "outline" : "default"}
                className="gap-1.5"
              >
                <Link
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHub className="!h-4 !w-4" aria-hidden="true" />
                  GitHub
                </Link>
              </Button>
            )}
            {!hasGithub && (
              <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Private repo
              </span>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

export default function Projects() {
  const projects: ProjectItem[] = data.portifolio;

  return (
    <section id="projects" className="scroll-mt-20 space-y-8">
      <div className="space-y-2 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Selected Projects</h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Recent systems, developer tools, and full-stack applications I&apos;ve
          designed and shipped.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </ul>

      <div className="flex justify-center">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <Link
            href={data.personal.socialMedias.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore more repositories on GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
