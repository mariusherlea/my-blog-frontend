
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Special_Elite } from "next/font/google";

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function CategoryNavigation({
  categories,
}: {
  categories: {
    documentId: string;
    slug: string;
    name: string;
  }[];
}) {
  const [header, setHeader] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setHeader(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const links = [
    { path: "/articles", name: "All Articles" },
    ...categories.map((category) => ({
      path: `/category/${category.slug}`,
      name: category.name,
    })),
  ];

  const linkClass = (path: string) =>
    `relative capitalize transition-all hover:text-[#8CC63F] ${
      pathname === path
        ? "font-semibold text-[#8CC63F]"
        : "text-white"
    }`;

  return (
    <header
      className={`${
        header
          ? "bg-[#171717] py-4 shadow-lg border-b border-white/10"
          : "bg-[#171717] py-6"
      } sticky top-0 z-30 transition-all`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center gap-x-6">
          <Link
            href="https://www.mariusherlea.dev/"
            aria-label="Marius Herlea"
          >
            <span
              className={`${specialElite.className} text-[38px] leading-none`}
              style={{
                color: "#8CC63F",
                textShadow: "0 0 5px rgba(140, 198, 63, 0.35)",
              }}
            >
              MH
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden xl:flex flex-1 justify-end items-center gap-x-8 whitespace-nowrap">
            {links.map((link) => (
              <Link
                href={link.path}
                key={link.path}
                className={linkClass(link.path)}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="xl:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 text-white"
          >
            <span
              className={`h-[2px] w-6 bg-current transition-all ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-current transition-all ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-current transition-all ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav className="xl:hidden mt-5 border-t border-white/10 pt-4 pb-2 flex flex-col gap-y-5">
            {links.map((link) => (
              <Link
                href={link.path}
                key={link.path}
                onClick={() => setMenuOpen(false)}
                className={linkClass(link.path)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
