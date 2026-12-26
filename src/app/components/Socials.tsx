
"use client";

import Link from "next/link";
import {
  RiYoutubeFill,
  RiLinkedinFill,
  RiGithubFill,
} from "react-icons/ri";

const icons = [
  {
    path: "https://www.youtube.com/@travelbycoordinates7814",
    name: RiYoutubeFill,
    label: "YouTube",
  },
  {
    path: "https://www.linkedin.com/in/mariusherlea/",
    name: RiLinkedinFill,
    label: "LinkedIn",
  },
  {
    path: "https://github.com/mariusherlea",
    name: RiGithubFill,
    label: "GitHub",
  },
];

export default function Socials() {
  return (
    <div className="flex items-center justify-center gap-x-6 mb-4">
      {icons.map((icon) => {
        const Icon = icon.name;

        return (
          <Link
            key={icon.label}
            href={icon.path}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icon.label}
            className="text-primary dark:text-white/70 text-[20px] hover:text-black dark:hover:text-primary transition-colors"
          >
            <Icon />
          </Link>
        );
      })}
    </div>
  );
}
