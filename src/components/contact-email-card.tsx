"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const email = "hello@arttecstudio.com";

export default function ContactEmailCard({
  className,
}: {
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cn("rounded-lg border border-white/10 bg-white/4 p-4", className)}>
      <div className="text-xs uppercase tracking-[0.18em] text-white/45 flex items-center gap-3">
        <Mail className="size-4 text-primary" />
        Email
      </div>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={`mailto:${email}`}
          className="text-lg text-white transition-colors hover:text-primary"
        >
          {email}
        </a>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="border-white/15 bg-transparent text-background"
          onClick={handleCopy}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}
