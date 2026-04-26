import {
  ArrowRight,
  DraftingCompass,
  Hammer,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";

const studioMetrics = [
  { value: "12+", label: "years shaping immersive interiors" },
  { value: "03", label: "disciplines under one creative direction" },
  { value: "100%", label: "bespoke concepts tailored to the brief" },
];

const studioServices = [
  {
    title: "Architecture",
    description:
      "Spatial concepts with proportion, circulation, and atmosphere considered from the first sketch.",
    icon: DraftingCompass,
  },
  {
    title: "Interior Design",
    description:
      "Material palettes, lighting moods, and custom details that make each room feel composed rather than decorated.",
    icon: Lightbulb,
  },
  {
    title: "Execution Support",
    description:
      "Design intent carried through site coordination, technical refinement, and finishing decisions.",
    icon: Hammer,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Listen to the space",
    description:
      "We begin with the brief, site constraints, and the emotional tone the project should hold.",
  },
  {
    number: "02",
    title: "Shape the atmosphere",
    description:
      "Concepts are developed through layout, contrast, and materials that establish the room's character.",
  },
  {
    number: "03",
    title: "Refine every junction",
    description:
      "Lighting, built-ins, textures, and transitions are resolved until the design feels effortless.",
  },
  {
    number: "04",
    title: "Deliver with clarity",
    description:
      "We support execution so the finished environment preserves the discipline of the original idea.",
  },
];

export default function Home() {
  const [featuredProject, secondaryProject, tertiaryProject] = projects;

  return (
    <main className="relative">
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <video
            src="/assets/videos/background.mp4"
            autoPlay
            loop
            muted
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
          <div className="absolute inset-0 bg-black/40 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.8)_0%,transparent_70%)]" />
        </div>
        <div className="relative z-10 flex h-full flex-col items-center justify-end gap-6 p-12 lg:lg:px-20 pb-32 text-center md:items-start md:text-start">
          <div id="hero-logo">
            <Image
              src="/assets/images/Logo.svg"
              alt="ArtTec Constructions"
              width={538}
              height={183}
              priority
              className="w-64 md:w-96"
            />
          </div>
          <div className="mb-8 text-5xl text-background sm:text-7xl">
            The Art of Architecture
            <div className="font-bold text-primary">Embraces Silence</div>
          </div>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/projects">Discover more</Link>
          </Button>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(18,18,18,1)_0%,rgba(24,24,24,1)_100%)] text-background">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />
        <div className="mx-auto grid gap-12 px-6 py-24 md:px-12 lg:grid-cols-[1.15fr_0.85fr] lg:px-20 lg:py-32">
          <div className="space-y-8">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/55">
              <Sparkles className="size-4 text-primary" />
              Studio Perspective
            </div>
            <div className="max-w-3xl space-y-6">
              <h2 className="max-w-2xl text-4xl leading-tight md:text-6xl">
                We design spaces that feel composed before they ever ask to be
                noticed.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
                ArtTec approaches architecture and interiors as an exercise in
                restraint. The goal is not noise or novelty, but environments
                with weight, calm, and an immediate sense of belonging.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/about-us">
                  About the Studio
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/15 bg-transparent text-background"
                asChild
              >
                <Link href="/contact-us">Book a Consultation</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
            {studioMetrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-white/4 px-6 py-8 md:px-8 md:py-10"
              >
                <div className="text-4xl text-primary md:text-5xl">
                  {metric.value}
                </div>
                <p className="mt-3 max-w-xs text-sm uppercase tracking-[0.16em] text-white/55">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(21,21,21,1)_100%)] text-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,123,56,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.06),transparent_28%)]" />
        <div className="relative mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-6">
              <div className="text-xs uppercase tracking-[0.24em] text-white/50">
                What We Do
              </div>
              <h2 className="max-w-xl text-4xl leading-tight md:text-5xl">
                A full design language, not isolated styling decisions.
              </h2>
              <p className="max-w-xl text-base leading-8 text-white/70">
                The best studios feel convincing because every layer speaks the
                same language. We bring concept, detailing, and execution into a
                single line of thought.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-3">
              {studioServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="bg-white/4 p-6 md:min-h-72 md:p-8"
                  >
                    <div className="mb-8 flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/6">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <h3 className="text-2xl">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-white/70">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(16,16,16,1)_0%,rgba(22,22,22,1)_100%)] text-background">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.24em] text-white/50">
                Selected Work
              </div>
              <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
                Projects that balance atmosphere with discipline.
              </h2>
            </div>
            <Button variant="ghost" className="w-fit text-primary" asChild>
              <Link href="/projects">
                Explore All Projects
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Link
              href={`/projects/${featuredProject.id}`}
              className="group relative min-h-130 overflow-hidden rounded-lg bg-custom-bg"
            >
              <Image
                src={featuredProject.image}
                alt={featuredProject.title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-8 text-background">
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-white/60">
                    {featuredProject.category}
                  </div>
                  <div className="mt-3 text-3xl md:text-4xl">
                    {featuredProject.title}
                  </div>
                </div>
                <ArrowRight className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>

            <div className="grid gap-6">
              {[secondaryProject, tertiaryProject].map((project) => (
                <Link
                  href={`/projects/${project.id}`}
                  key={project.id}
                  className="group grid min-h-62 overflow-hidden rounded-lg border border-white/10 bg-white/4 md:grid-cols-[0.95fr_1.05fr]"
                >
                  <div className="relative min-h-55">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 25vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 md:p-8">
                    <div>
                      <div className="text-xs uppercase tracking-[0.16em] text-white/50">
                        {project.category}
                      </div>
                      <h3 className="mt-3 text-2xl">{project.title}</h3>
                      <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">
                        A tailored environment where material restraint and
                        brand presence are kept in careful balance.
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-primary">
                      View project
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(20,20,20,1)_0%,rgba(14,14,14,1)_100%)] text-background">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-5">
              <div className="text-xs uppercase tracking-[0.24em] text-white/50">
                Design Process
              </div>
              <h2 className="max-w-lg text-4xl leading-tight md:text-5xl">
                A good project should feel considered at every distance.
              </h2>
              <p className="max-w-lg text-base leading-8 text-white/68">
                What clients usually respond to is not one headline gesture, but
                the way every choice feels related. That coherence is the real
                luxury.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="grid gap-4 bg-white/4 px-6 py-7 md:grid-cols-[120px_1fr] md:px-8"
                >
                  <div className="text-sm uppercase tracking-[0.2em] text-primary">
                    Step {step.number}
                  </div>
                  <div>
                    <h3 className="text-2xl">{step.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-white/68">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
