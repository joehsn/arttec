import { ArrowRight, Layers3, MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  const [featuredProject] = projects;

  return (
    <main className="relative bg-custom-bg text-background">
      <section className="relative overflow-hidden bg-custom-bg text-background py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,123,56,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative mx-auto flex flex-col gap-10 px-6 py-18 md:px-12 lg:px-20 lg:py-24">
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/55">
            <Layers3 className="size-4 text-primary" />
            Projects
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl leading-tight md:text-7xl">
                Spaces shaped through atmosphere, order, and material clarity.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
                This selection brings together hospitality, retail, and interior
                work approached with the same belief: a project becomes powerful
                when every decision feels related.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
              <div className="bg-white/4 px-6 py-7">
                <div className="text-4xl text-primary">{projects.length}</div>
                <div className="mt-3 text-xs uppercase tracking-[0.18em] text-white/55">
                  Selected projects currently featured
                </div>
              </div>
              <div className="bg-white/4 px-6 py-7">
                <div className="text-4xl text-primary">03</div>
                <div className="mt-3 text-xs uppercase tracking-[0.18em] text-white/55">
                  Focus areas across hospitality, retail, and interiors
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(18,18,18,1)_0%,rgba(24,24,24,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="mb-12 space-y-4">
            <div className="text-xs uppercase tracking-[0.24em] text-white/50">
              Featured Project
            </div>
            <h2 className="max-w-2xl text-4xl leading-tight text-background md:text-5xl">
              A closer look at one of the studio&apos;s defining spaces.
            </h2>
          </div>
          <Link
            href={`/projects/${featuredProject.id}`}
            className="group grid overflow-hidden rounded-lg bg-custom-bg text-background lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="relative min-h-95">
              <Image
                src={featuredProject.image}
                alt={featuredProject.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 transition-transform duration-700 bg-linear-to-t from-black/70 via-black/15 group-hover:scale-105 to-transparent" />
            </div>

            <div className="flex flex-col justify-between gap-10 p-8 md:p-10 lg:p-12">
              <div className="space-y-5">
                <div className="text-xs uppercase tracking-[0.22em] text-white/55">
                  Featured Project
                </div>
                <div>
                  <h2 className="text-4xl md:text-5xl">
                    {featuredProject.title}
                  </h2>
                  <div className="mt-3 text-sm uppercase tracking-[0.16em] text-primary/90">
                    {featuredProject.eyebrow} | {featuredProject.clientType}
                  </div>
                </div>
                <p className="max-w-xl text-base leading-8 text-white/72">
                  {featuredProject.description}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-primary">
                View project
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(20,20,20,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.24em] text-white/50">
                Project Archive
              </div>
              <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
                Each environment is designed to feel resolved, not merely
                styled.
              </h2>
            </div>
            <Button variant="ghost" className="w-fit px-0 text-primary" asChild>
              <Link href="/contact-us">
                Start a similar project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-6">
            {projects.map((project, index) => (
              <Link
                href={`/projects/${project.id}`}
                key={project.id}
                className="group grid overflow-hidden rounded-lg border border-white/10 bg-white/4 lg:grid-cols-[0.95fr_1.05fr]"
              >
                <div className="relative min-h-[320px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col justify-between gap-8 p-8 md:p-10">
                  <div className="space-y-5">
                    <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.18em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
                      <span>Project {String(index + 1).padStart(2, "0")}</span>
                      <span>{project.year}</span>
                    </div>
                    <div>
                      <h3 className="text-3xl md:text-4xl">{project.title}</h3>
                      <div className="mt-3 text-sm uppercase tracking-[0.16em] text-primary">
                        {project.eyebrow} | {project.clientType}
                      </div>
                    </div>
                    <p className="max-w-xl text-base leading-8 text-white/68">
                      {project.summary}
                    </p>
                  </div>

                  <div className="grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 md:grid-cols-3">
                    <div className="bg-white/4 px-4 py-4">
                      <div className="text-xs uppercase tracking-[0.16em] text-white/45">
                        Branches
                      </div>
                      <div className="mt-2 text-sm leading-6 text-white/68">
                        {project.branchCount}
                      </div>
                    </div>
                    <div className="bg-white/4 px-4 py-4">
                      <div className="text-xs uppercase tracking-[0.16em] text-white/45">
                        Total Area
                      </div>
                      <div className="mt-2 text-sm leading-6 text-white/68">
                        {project.totalAreaSqM} m2
                      </div>
                    </div>
                    <div className="bg-white/4 px-4 py-4">
                      <div className="text-xs uppercase tracking-[0.16em] text-white/45">
                        Delivery
                      </div>
                      <div className="mt-2 text-sm leading-6 text-white/68">
                        Turn-key with MEP design
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-primary">
                    Open case study
                    <MoveRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
