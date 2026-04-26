import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectMediaCarousel from "@/components/project-media-carousel";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getProjectById, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: String(project.id),
  }));
}

export default async function ProjectDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const project = getProjectById(Number(id));

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter((entry) => entry.id !== project.id);
  const heroGallery = project.gallery.slice(0, 3);
  const remainingGallery = project.gallery.slice(3);

  return (
    <main className="relative bg-custom-bg text-background">
      <section className="relative overflow-hidden bg-custom-bg text-background py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,123,56,0.22),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative mx-auto px-6 py-16 md:px-12 lg:px-20 lg:py-24">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to Projects
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-end">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/55">
                <Compass className="size-4 text-primary" />
                {project.eyebrow}
              </div>
              <div>
                <h1 className="max-w-4xl text-5xl leading-tight md:text-7xl">
                  {project.title}
                </h1>
                <div className="mt-4 text-sm uppercase tracking-[0.18em] text-primary/90">
                  {project.clientType} | {project.year}
                </div>
              </div>
              <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {project.services.slice(0, 4).map((service) => (
                  <div
                    key={service}
                    className="rounded-md border border-white/10 bg-white/4 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/72"
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border border-white/10 bg-white/4 text-background ring-0">
                <CardHeader>
                  <CardDescription className="text-xs uppercase tracking-[0.18em] text-white/45">
                    Project Summary
                  </CardDescription>
                  <CardTitle className="text-2xl text-background">
                    <span className="text-primary">Full-scope</span> execution
                    with a strong brand atmosphere.
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-white/72">
                    {project.summary}
                  </p>
                </CardContent>
              </Card>

              <Card className="border border-white/10 bg-white/4 text-background ring-0">
                <CardHeader>
                  <CardDescription className="text-xs uppercase tracking-[0.18em] text-white/45">
                    Quick Facts
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="text-3xl text-primary">
                      {project.branchCount}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-[0.16em] text-white/45">
                      Branches
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl text-primary">
                      {project.totalAreaSqM}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-[0.16em] text-white/45">
                      m2 delivered
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-xs uppercase tracking-[0.16em] text-white/45">
                      Location
                    </div>
                    <div className="mt-2 text-sm leading-7 text-white/72">
                      {project.location}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(18,18,18,1)_0%,rgba(24,24,24,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:grid-rows-2">
              <div className="relative min-h-[460px] overflow-hidden rounded-lg border border-white/10 bg-white/4 md:row-span-2">
                <Image
                  src={heroGallery[0] ?? project.image}
                  alt={`${project.title} primary view`}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
              </div>
              {heroGallery.slice(1).map((image, index) => (
                <div
                  key={image}
                  className="relative min-h-[220px] overflow-hidden rounded-lg border border-white/10 bg-white/4"
                >
                  <Image
                    src={image}
                    alt={`${project.title} detail view ${index + 2}`}
                    fill
                    sizes="(min-width: 1024px) 22vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="text-xs uppercase tracking-[0.24em] text-white/50">
                  Design Intent
                </div>
                <h2 className="max-w-xl text-4xl leading-tight md:text-5xl">
                  A project built around{" "}
                  <span className="text-primary">brand clarity</span>,{" "}
                  <span className="text-primary">spatial calm</span>, and{" "}
                  <span className="text-primary">turn-key precision</span>.
                </h2>
                <p className="max-w-xl text-base leading-8 text-white/68">
                  {project.approach}
                </p>
              </div>

              <div className="grid gap-4">
                {project.outcomes.map((outcome, index) => (
                  <Card
                    key={outcome}
                    className="border border-white/10 bg-white/4 text-background ring-0"
                  >
                    <CardContent className="grid gap-3 px-5 py-5 md:grid-cols-[90px_1fr]">
                      <div className="text-xs uppercase tracking-[0.18em] text-primary">
                        Outcome {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="text-sm leading-7 text-white/72">
                        {outcome}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8">
            <Button size="lg" asChild className="w-fit">
              <Link href="/contact-us">
                Start a Similar Project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(20,20,20,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.24em] text-white/50">
              Project Scope
            </div>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
              Services delivered across concept coordination, technical
              packages, and final execution.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="rounded-lg border border-white/10 bg-white/4 p-6 md:p-8">
              <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                Scope Snapshot
              </div>
              <div className="mt-5 text-6xl text-primary">
                {String(project.services.length).padStart(2, "0")}
              </div>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">
                Each package was coordinated as part of one continuous delivery
                stream, from technical planning to the final on-site finish.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
              {project.services.map((service, index) => (
                <div
                  key={service}
                  className="grid gap-3 bg-white/4 px-5 py-5 md:grid-cols-[88px_1fr]"
                >
                  <div className="text-xs uppercase tracking-[0.18em] text-primary">
                    Scope {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="text-lg text-white/88">{service}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(18,18,18,1)_0%,rgba(24,24,24,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.24em] text-white/50">
              Branches
            </div>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
              Site-specific delivery across each project location.
            </h2>
          </div>

          <div className="mt-12 overflow-hidden rounded-lg border border-white/10 bg-white/4">
            <div className="hidden grid-cols-[1.2fr_0.9fr_0.55fr_0.45fr_1.35fr] gap-4 border-b border-white/10 px-6 py-4 text-xs uppercase tracking-[0.18em] text-white/40 lg:grid">
              <div>Branch</div>
              <div>Package</div>
              <div>Area</div>
              <div>Floors</div>
              <div>Delivery</div>
            </div>

            {project.branches.map((branch, index) => (
              <div
                key={branch.name}
                className="grid gap-5 border-b border-white/10 px-6 py-6 last:border-b-0 lg:grid-cols-[1.2fr_0.9fr_0.55fr_0.45fr_1.35fr] lg:items-start lg:gap-4"
              >
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-primary">
                    Branch {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-2 text-2xl text-white">{branch.name}</div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-white/40 lg:hidden">
                    Package
                  </div>
                  <div className="mt-2 text-sm leading-7 text-white/72 lg:mt-0">
                    {branch.package}
                  </div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-white/40 lg:hidden">
                    Area
                  </div>
                  <div className="mt-2 text-lg text-primary lg:mt-0">
                    {branch.areaSqM} m2
                  </div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-white/40 lg:hidden">
                    Floors
                  </div>
                  <div className="mt-2 text-sm leading-7 text-white/72 lg:mt-0">
                    {branch.floors}
                  </div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-white/40 lg:hidden">
                    Delivery
                  </div>
                  <div className="mt-2 text-sm leading-7 text-white/72 lg:mt-0">
                    {branch.delivery}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(18,18,18,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.24em] text-white/50">
              Gallery
            </div>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
              Built images from the finished environment.
            </h2>
          </div>

          <div className="mt-12">
            <ProjectMediaCarousel
              key={`gallery-${project.id}-${remainingGallery.length > 0 ? remainingGallery.join("|") : project.gallery.join("|")}`}
              images={
                remainingGallery.length > 0 ? remainingGallery : project.gallery
              }
              projectTitle={project.title}
              sectionLabel="Gallery"
              fit="cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(18,18,18,1)_0%,rgba(24,24,24,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.24em] text-white/50">
              Blueprints
            </div>
            <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
              Technical drawings and layout studies behind the project.
            </h2>
          </div>

          <div className="mt-12">
            <ProjectMediaCarousel
              key={`blueprints-${project.id}-${project.blueprints.join("|")}`}
              images={project.blueprints}
              projectTitle={project.title}
              sectionLabel="Blueprints"
              fit="contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(20,20,20,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.24em] text-white/50">
                Related Projects
              </div>
              <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
                Continue through the rest of the studio&apos;s selected work.
              </h2>
            </div>
            <Button variant="ghost" className="w-fit px-0 text-primary" asChild>
              <Link href="/projects">
                View all projects
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {relatedProjects.map((entry) => (
              <Link
                href={`/projects/${entry.id}`}
                key={entry.id}
                className="group overflow-hidden rounded-lg border border-white/10 bg-white/4"
              >
                <div className="relative min-h-[280px]">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="text-xs uppercase tracking-[0.16em] text-white/50">
                    {entry.eyebrow} | {entry.year}
                  </div>
                  <h3 className="mt-3 text-3xl">{entry.title}</h3>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-white/68">
                    {entry.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
