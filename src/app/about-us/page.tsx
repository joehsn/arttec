import {
  Compass,
  DraftingCompass,
  Hammer,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const principles = [
  {
    title: "Atmosphere before ornament",
    description:
      "We shape the feeling of a space first, then allow details to support that mood with discipline.",
    icon: Sparkles,
  },
  {
    title: "Architecture and interiors in one language",
    description:
      "Planning, materiality, lighting, and furniture direction are treated as one continuous composition.",
    icon: DraftingCompass,
  },
  {
    title: "Execution with intent",
    description:
      "Design quality depends on how ideas survive reality, so refinement continues well beyond concept.",
    icon: Hammer,
  },
];

const values = [
  "Quiet luxury over visual excess",
  "Materials selected for tactility and longevity",
  "Lighting used to shape emotion, not just visibility",
  "Clear circulation and calmer spatial rhythm",
];

const capabilities = [
  {
    title: "Residential",
    description:
      "Homes designed to feel grounded, intimate, and deeply livable.",
  },
  {
    title: "Hospitality",
    description:
      "Restaurants and guest environments with strong atmosphere and measured identity.",
  },
  {
    title: "Retail",
    description:
      "Commercial spaces that balance product clarity with architectural presence.",
  },
];

export default function AboutUsPage() {
  return (
    <main className="relative bg-custom-bg text-background">
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,123,56,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative mx-auto grid gap-12 px-6 py-16 md:px-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-20 lg:py-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/55">
              <Compass className="size-4 text-primary" />
              About the Studio
            </div>
            <h1 className="max-w-4xl text-5xl leading-tight md:text-7xl">
              We design spaces that feel inevitable, calm, and precisely held.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              ArtTec is a design studio working across architecture, interiors,
              and execution support. Our work is driven by restraint,
              atmosphere, and the belief that real luxury often arrives through
              clarity rather than excess.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
            <div className="bg-white/4 px-6 py-7 flex flex-col justify-end h-full">
              <div className="text-4xl text-primary">12+</div>
              <div className="mt-3 text-xs uppercase tracking-[0.18em] text-white/55">
                Years shaping interiors with architectural discipline
              </div>
            </div>
            <div className="bg-white/4 px-6 py-7 flex flex-col justify-end h-full">
              <div className="text-4xl text-primary">03</div>
              <div className="mt-3 text-xs uppercase tracking-[0.18em] text-white/55">
                Core project types across residential, hospitality, and retail
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(18,18,18,1)_0%,rgba(24,24,24,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs uppercase tracking-[0.24em] text-white/50">
              Our Philosophy
            </div>
            <h2 className="text-4xl leading-tight md:text-5xl">
              The most memorable spaces do not perform. They simply feel
              resolved.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/68">
              We are interested in proportion, material contrast, and light that
              deepens atmosphere. Every project is approached with the same
              intention: to make the final environment feel quieter, clearer,
              and more enduring than trend-led design usually allows.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="bg-white/4 p-6 md:min-h-72 md:p-8"
                >
                  <div className="mb-8 flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/6">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <h3 className="text-2xl">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/70">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(20,20,20,1)_100%)]">
        <div className="mx-auto grid gap-10 px-6 py-24 md:px-12 lg:grid-cols-[0.95fr_1.05fr] lg:px-20 lg:py-32">
          <div className="space-y-5">
            <div className="text-xs uppercase tracking-[0.24em] text-white/50">
              What Guides Us
            </div>
            <h2 className="max-w-xl text-4xl leading-tight md:text-5xl">
              Design becomes stronger when every layer speaks the same language.
            </h2>
            <p className="max-w-xl text-base leading-8 text-white/68">
              Our projects are shaped through consistency of tone. Architecture,
              interiors, detailing, lighting, and material decisions should
              never feel unrelated. The final experience depends on that
              alignment.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
            {values.map((value) => (
              <div key={value} className="bg-white/4 px-6 py-5">
                <div className="text-sm uppercase tracking-[0.16em] text-white/72">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(18,18,18,1)_0%,rgba(24,24,24,1)_100%)]">
        <div className="mx-auto px-6 py-24 md:px-12 lg:px-20 lg:py-32">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.24em] text-white/50">
                Capabilities
              </div>
              <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
                We work where architecture, brand presence, and lived experience
                meet.
              </h2>
            </div>
            <Button variant="ghost" className="w-fit px-0 text-primary" asChild>
              <Link href="/projects">See the work</Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-3">
            {capabilities.map((capability) => (
              <div key={capability.title} className="bg-white/4 p-6 md:p-8">
                <div className="text-2xl">{capability.title}</div>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(18,18,18,1)_100%)]">
        <div className="mx-auto grid gap-10 px-6 py-24 md:px-12 lg:grid-cols-[1fr_auto] lg:items-end lg:px-20 lg:py-32">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/50">
              <Lightbulb className="size-4 text-primary" />
              Next Step
            </div>
            <h2 className="max-w-3xl text-4xl leading-tight md:text-6xl">
              If the project needs calm, clarity, and a stronger design point of
              view, we should talk.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/68">
              We usually begin with scope, site context, desired atmosphere, and
              how the space should be experienced once it is complete.
            </p>
          </div>

          <Button size="lg" asChild>
            <Link href="/contact-us">Start the Conversation</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
