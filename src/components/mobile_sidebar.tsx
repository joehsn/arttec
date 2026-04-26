"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MobileSidebarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
  links: {
    label: string;
    href: string;
  }[];
}

export function MobileSidebar({
  mobileMenuOpen,
  setMobileMenuOpen,
  links,
}: MobileSidebarProps) {
  return (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="p-2 text-background md:hidden"
          aria-label="Open menu"
        >
          <MenuIcon className="h-6 w-6" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[18rem] border-l border-white/10 bg-custom-bg/85 p-0 text-background backdrop-blur-md"
      >
        <SheetHeader className="border-b border-white/10 px-6 py-5 text-left">
          <SheetTitle className="text-background">Navigation</SheetTitle>
          <SheetDescription className="text-white/60">
            Explore the studio, portfolio, and contact page.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-3 px-4 py-6">
          {links.map((link) => (
            <SheetClose key={link.label + link.href} asChild>
              <Button
                asChild
                variant="ghost"
                className="h-11 justify-start rounded-md px-4 text-background hover:bg-white/10 hover:text-background"
              >
                <Link href={link.href}>{link.label}</Link>
              </Button>
            </SheetClose>
          ))}
        </div>

        <div className="mt-auto border-t border-white/10 px-6 py-5">
          <div className="text-xs uppercase tracking-[0.2em] text-white/40">
            ArtTec Constructions
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
