
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Special_Elite } from "next/font/google";
import { motion } from "framer-motion";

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
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setHeader(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { path: "/articles", name: "All Articles" },
    ...categories.map((category) => ({
      path: `/category/${category.slug}`,
      name: category.name,
    })),
  ];

  return (
    <header
      className={`${
        header
          ? "py-4 bg-white shadow-lg dark:bg-accent"
          : "py-6 dark:bg-transparent"
      } sticky top-0 z-30 transition-all ${
        pathname === "/" ? "bg-[#fef9f5]" : ""
      }`}
    >
      <div className="container mx-auto">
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

<nav className="flex flex-1 justify-end items-center gap-x-8 whitespace-nowrap">
  {links.map((link) => (
    <Link
  href={link.path}
  key={link.path}
  className={`relative capitalize transition-all hover:text-[#8CC63F] ${
    pathname === link.path ? "text-[#8CC63F] font-semibold" : ""
  }`}
>
      {pathname === link.path && (
        <motion.span
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          transition={{ type: "tween" }}
          layoutId="underline"
          className="absolute left-0 top-full block h-[2px] w-full bg-primary"
        />
      )}

      {link.name}
    </Link>
  ))}
</nav>
         
        </div>
      </div>
    </header>
  );
}
