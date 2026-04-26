import { MessageSquareText } from "lucide-react";
import {
  FaFacebook as FacebookIcon,
  FaInstagram as InstagramIcon,
  FaLinkedin as LinkedinIcon,
} from "react-icons/fa6";
import ContactEmailCard from "@/components/contact-email-card";
import { Button } from "@/components/ui/button";

const socials = [
  { label: "Instagram", href: "#", icon: InstagramIcon },
  { label: "LinkedIn", href: "#", icon: LinkedinIcon },
  { label: "Facebook", href: "#", icon: FacebookIcon },
];

export default function ContactUsPage() {
  return (
    <main className="relative bg-custom-bg text-background">
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,123,56,0.22),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative mx-auto grid gap-12 px-6 py-16 md:px-12 grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-24">
          <div className="space-y-6 lg:row-span-2">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/55">
              <MessageSquareText className="size-4 text-primary" />
              Contact Us
            </div>
            <h1 className="max-w-4xl text-5xl leading-tight md:text-7xl">
              Every good project begins with a clear conversation.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              This page is designed as a project inquiry starting point. If you
              already know the atmosphere, scope, or ambition you want the space
              to hold, we can begin from there.
            </p>
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.2em] text-white/45">
                Social Media
              </div>
              <div className="flex items-center gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <Button
                      key={social.label}
                      asChild
                      variant="outline"
                      size="icon-lg"
                      className="border-white/15 bg-transparent text-background"
                    >
                      <a
                        href={social.href}
                        aria-label={social.label}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <Icon className="size-5" />
                      </a>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          <form className="mt-8 grid gap-4 rounded-lg border border-white/10 bg-white/4 p-6 md:grid-cols-2 md:p-8">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-xs uppercase tracking-[0.18em] text-white/45"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="h-12 w-full rounded-md border border-white/10 bg-white/4 px-4 text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-xs uppercase tracking-[0.18em] text-white/45"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="h-12 w-full rounded-md border border-white/10 bg-white/4 px-4 text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label
                htmlFor="project-type"
                className="text-xs uppercase tracking-[0.18em] text-white/45"
              >
                Project Type
              </label>
              <input
                id="project-type"
                name="projectType"
                type="text"
                placeholder="Residential, hospitality, retail..."
                className="h-12 w-full rounded-md border border-white/10 bg-white/4 px-4 text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label
                htmlFor="message"
                className="text-xs uppercase tracking-[0.18em] text-white/45"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell us about the space, timeline, and what you want it to feel like."
                className="w-full rounded-md border border-white/10 bg-white/4 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-primary focus:outline-none h-52 max-h-96"
              />
            </div>

            <div className="md:col-span-2">
              <Button type="submit" size="lg">
                Send Inquiry
              </Button>
            </div>
          </form>
          <ContactEmailCard className="lg:col-start-2 lg:col-end-3" />
        </div>
      </section>
    </main>
  );
}
