"use client";

import { cx } from "class-variance-authority";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MobileSidebar } from "./mobile_sidebar";
import { Button } from "./ui/button";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About US", href: "/about-us" },
  { label: "Contact US", href: "/contact-us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const heroLogo = document.getElementById("hero-logo");
      const hasScrolled = window.scrollY > 50;

      setScrolled(hasScrolled);

      if (!heroLogo) {
        setShowLogo(pathname !== "/");
        return;
      }

      const { bottom } = heroLogo.getBoundingClientRect();
      setShowLogo(bottom <= 96);
    };

    handleScroll();
    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <nav
      className={cx(
        "fixed top-0 left-0 w-full flex justify-between items-center px-6 lg:px-20 z-50 transition-all duration-300",
        scrolled
          ? "bg-custom-bg/20 backdrop-blur-md border-b shadow-lg py-6"
          : "bg-transparent py-12",
      )}
    >
      <Link href="/">
        <Image
          src="/assets/images/Logo_icon.svg"
          alt="logo"
          width={60}
          height={60}
          className={cx(
            "h-10 w-auto transition-all duration-300",
            showLogo
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0",
          )}
        />
      </Link>

      {isDesktop ? (
        <div className="flex items-center justify-center gap-x-4">
          {links.map((link, idx, linksCopy) => (
            <Button
              key={link.label + link.href}
              asChild
              variant={linksCopy.length === idx + 1 ? "default" : "ghost"}
            >
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>
      ) : (
        <MobileSidebar
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          links={links}
        />
      )}
    </nav>
  );
}
