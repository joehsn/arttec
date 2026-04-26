import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-custom-bg pt-28 text-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,123,56,0.22),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,123,56,0.45),transparent)]" />

      <section className="relative mx-auto flex min-h-[calc(100svh-7rem)] max-w-7xl items-center px-6 py-16 md:px-12 lg:px-20">
        <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/55">
              <Compass className="size-4 text-primary" />
              Page Not Found
            </div>

            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-primary/80">
                Error 404
              </p>
              <h1 className="max-w-3xl text-5xl leading-tight md:text-7xl">
                The path disappeared, but the design language is still intact.
              </h1>
              <p className="max-w-xl text-base leading-8 text-white/70 md:text-lg">
                The page you were looking for does not exist, may have moved, or
                was never part of the current structure. Let&apos;s guide you
                back to the parts of ArtTec that are still very much alive.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/">
                  <ArrowLeft className="size-4" />
                  Return Home
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/15 bg-transparent text-background"
                asChild
              >
                <Link href="/projects">
                  Explore Projects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
            <div className="bg-white/4 p-8 md:p-10">
              <Image
                src="/assets/images/Logo.svg"
                alt="ArtTec Constructions"
                width={240}
                height={82}
                className="h-auto w-40 md:w-48"
              />
              <div className="mt-10 text-7xl leading-none text-primary md:text-8xl">
                404
              </div>
              <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">
                A considered space should always offer orientation. This one now
                does too.
              </p>
            </div>

            <div className="grid gap-px bg-white/10 md:grid-cols-2">
              <div className="bg-white/4 p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Recommended
                </div>
                <div className="mt-4 text-2xl">Projects</div>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  See the studio&apos;s latest residential and branded spaces.
                </p>
              </div>

              <div className="bg-white/4 p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Next Step
                </div>
                <div className="mt-4 text-2xl">Contact</div>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  Start a conversation if you already know what you want to
                  build.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
