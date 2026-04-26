import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-custom-bg text-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,123,56,0.22),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_32%)]" />
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex flex-col gap-14 px-6 py-18 md:px-12 lg:px-20">
          <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-5">
              <div className="text-xs uppercase tracking-[0.24em] text-white/55">
                Begin the Conversation
              </div>
              <h2 className="max-w-2xl text-4xl leading-tight md:text-6xl">
                Architecture becomes memorable when nothing feels accidental.
              </h2>
              <p className="max-w-xl text-base leading-8 text-white/70">
                If you are shaping a residence, hospitality concept, or retail
                environment, we can help define a direction that feels precise
                from the first impression to the final finish.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Button size="lg" asChild>
                <Link href="/contact-us">Start a Project</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-12 md:grid-cols-[1.3fr_0.8fr_0.9fr]">
            <div className="space-y-5">
              <Image
                src="/assets/images/Logo.svg"
                alt="ArtTec Constructions"
                width={220}
                height={76}
                className="h-auto w-40 md:w-48"
              />
              <p className="max-w-md text-sm leading-7 text-white/65">
                A design studio focused on architectural calm, durable
                materiality, and interiors that stay compelling long after the
                reveal.
              </p>
            </div>

            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.2em] text-white/45">
                Navigate
              </div>
              <div className="flex flex-col items-start gap-3 text-sm text-white/75">
                <Link href="/">Home</Link>
                <Link href="/projects">Projects</Link>
                <Link href="/about-us">About Us</Link>
                <Link href="/contact-us">Contact Us</Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.2em] text-white/45">
                Studio Notes
              </div>
              <div className="space-y-3 text-sm leading-7 text-white/72">
                <p>Quiet luxury over trend-driven spectacle.</p>
                <p>Concept and execution aligned from start to finish.</p>
                <p>Spaces designed to be lived in, not just photographed.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.14em] text-white/38 md:flex-row md:items-center md:justify-between">
            <div>ArtTec Constructions</div>
            <div>Architecture Interior Design Execution Support</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
